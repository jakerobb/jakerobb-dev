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

Everywhere but on jakerobb.dev itself, the site loads the apps' beta versions. To work on the site and an app together,
build the app, serve its `dist/` as `car-calculators/beta/` or `network-designer/beta/` on another port (with CORS
allowed), and start the site with `NEXT_PUBLIC_APPS_URL` set to that address.

## Publishing

- **Beta:** every push to `main` builds an nginx image (`publish.yml`), for a site on my home network, unless it only
  changes files in `docs/`. That site shows its version, like `20261222174116`, in the corner of each page.
- **Live:** run the **Promote to live** workflow (`promote.yml`) with a version that's been on beta. It copies the site out
  of that version's image, without rebuilding it, and uploads it to a Cloudflare R2 bucket. To undo a release, promote the
  version before it.

[jakerobb.dev/version.json](https://jakerobb.dev/version.json) says which version is live, and which commit it was built
from. Past releases are under Deployments on GitHub. The apps are promoted separately, from their own repositories: if a
change here needs a change to an app, promote the app first.

The infrastructure for both is in [homelab](https://github.com/jakerobb/homelab).

## License

[AGPL-3.0](LICENSE)

The essay quoted in `public/wrong-side/` is by Rich O'Connor and isn't covered by it.
