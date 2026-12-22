# The beta site, beta.jakerobb.org. The real one is the same files in a Cloudflare
# R2 bucket, with no image involved (see .github/workflows/publish.yml).
#
# Runs natively on the build host (the output is platform-independent). Base
# images are pinned by digest as well as tag; Renovate bumps both together.
FROM --platform=$BUILDPLATFORM node:26.15.1@sha256:92161bd46fb90ae229ff170d73c37f231bb152f52d2264b72b8ac5d00c760f21 AS build

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Which releases of the calculators and network designer to load.
ARG APPS_CHANNEL=beta
RUN NEXT_PUBLIC_APPS_CHANNEL="$APPS_CHANNEL" npm run build

FROM nginxinc/nginx-unprivileged:1.31.7-alpine@sha256:b5047b9b76845eac124358373c6852377c52e4b05834a47647e955dd91cb8f1e

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out/ /usr/share/nginx/html/

EXPOSE 8080
