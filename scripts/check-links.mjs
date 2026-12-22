// Fails if a page in the exported site links to, or loads, a file that isn't in it.
// Only looks at the site's own addresses; other sites aren't contacted.
import {existsSync, readdirSync, readFileSync, statSync} from "node:fs";
import {dirname, join} from "node:path";

const SITE = "out";

function exists(path) {
  const file = join(SITE, decodeURIComponent(path));
  if (!existsSync(file)) return false;
  return statSync(file).isFile() || existsSync(join(file, "index.html"));
}

const pages = readdirSync(SITE, {recursive: true}).filter((name) => name.endsWith(".html"));
if (pages.length === 0) throw new Error(`No pages in ${SITE}/: run the build first`);

const broken = [];
for (const page of pages) {
  const html = readFileSync(join(SITE, page), "utf8");
  const addresses = new Set([...html.matchAll(/\s(?:href|src)=(["'])(.*?)\1/g)].map((match) => match[2]));
  for (const address of addresses) {
    if (address === "" || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(address)) continue;
    const path = address.replaceAll("&amp;", "&").split(/[?#]/)[0];
    if (path === "") continue;
    if (!exists(path.startsWith("/") ? path : join(dirname(page), path))) broken.push(`${page}: ${address}`);
  }
}

if (broken.length > 0) {
  console.error(`Broken links:\n${broken.join("\n")}`);
  process.exit(1);
}
console.log(`${pages.length} pages, no broken links.`);
