# The beta site, beta.jakerobb.org. The real one is the same files, copied out of
# this image into a Cloudflare R2 bucket (see .github/workflows/promote.yml).
#
# Runs natively on the build host (the output is platform-independent). Base
# images are pinned by digest as well as tag; Renovate bumps both together.
FROM --platform=$BUILDPLATFORM node:26.15.1@sha256:92161bd46fb90ae229ff170d73c37f231bb152f52d2264b72b8ac5d00c760f21 AS build

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

ARG VERSION=unknown
ARG COMMIT=unknown
RUN printf '{"version": "%s", "commit": "%s"}\n' "$VERSION" "$COMMIT" > out/version.json

FROM nginxinc/nginx-unprivileged:1.31.7-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e

COPY nginx.conf /etc/nginx/conf.d/default.conf
# Not nginx's own folder, which has a page of its own in it.
COPY --from=build /app/out/ /site/

EXPOSE 8080
