/**
 * Whether this is the real site, rather than the beta or a development copy. The same files are served on both, so it
 * can only be known in the browser.
 */
export function isLiveSite(): boolean {
  return ["jakerobb.dev", "www.jakerobb.dev"].includes(window.location.hostname);
}
