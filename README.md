# jakerobb.dev

The source of [jakerobb.dev](https://jakerobb.dev), my personal website: a [Next.js](https://nextjs.org) app exported
as static files.

- `app/`: the pages.
- `components/`: `ui/client/` runs in the browser; `ui/server/` is rendered at build time.
- `components/ui/client/micro-frontend/`: loads the calculators and the network designer, which are built and released from
  their own repositories, [car-calculators](https://github.com/jakerobb/car-calculators) and
  [network-designer](https://github.com/jakerobb/network-designer).
- `content/blog/`: blog posts, in MDX. Adding a file here adds a post.
- `public/`: files served as they are.

## Development

Needs the Node version in `.nvmrc`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # typechecks, then writes the site to out/
npm run check:links   # after a build: finds links to missing pages and files
```

There's no server behind the site, so anything that needs one (API routes, image optimization) won't work, and
values computed while rendering a page are fixed until the next build.

Photos carry metadata, which can include where they were taken. CI rejects images that have any; `npm run fix:images`
removes it without recompressing them.

To work on the site and an app together, build the app, serve its `dist/` as `car-calculators/beta/` or
`network-designer/beta/` on another port (with CORS allowed), and start the site with `NEXT_PUBLIC_APPS_URL` set to that
address and `NEXT_PUBLIC_APPS_CHANNEL=beta`.

## Publishing

`publish.yml` has two jobs, each off until its repository variable and secrets are set:

- **Beta:** every push to `main` builds an nginx image for a site on my home network, which loads the apps' beta releases.
- **Live:** run by hand, with `live` chosen. It uploads the site to a Cloudflare R2 bucket.

The infrastructure for both is in [homelab](https://github.com/jakerobb/homelab).

## License

[AGPL-3.0](LICENSE)

The essay quoted in `public/wrong-side/` is by Rich O'Connor and isn't covered by it.
