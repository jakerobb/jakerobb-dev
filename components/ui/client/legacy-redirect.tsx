"use client";

import {useEffect} from "react";

// The site's previous version kept its page addresses after a #, which only the browser sees, so no server or
// redirect rule can send these on.
const NEW_PATHS: Record<string, string> = {
  "/about": "/about/",
  "/about/elsewhere": "/elsewhere/",
  "/blog": "/blog/",
  "/cars/camaro": "/cars/camaro/",
  "/cars/grand-national": "/cars/gn/",
  "/cars/calculators/speed-and-gearing": "/projects/speed-and-gearing/",
  "/cars/calculators/track-fuel-economy": "/projects/track-fuel-economy/",
  "/cars/calculators/wheel-and-tire-size": "/projects/wheel-and-tire-size/",
  "/meta": "/meta/",
};

/** Sends old links, such as /#/cars/camaro, to the page's new address. Belongs on the home page. */
export default function LegacyRedirect() {
  useEffect(() => {
    const oldPath = window.location.hash.slice(1).replace(/\/+$/, "");
    if (Object.hasOwn(NEW_PATHS, oldPath)) window.location.replace(NEW_PATHS[oldPath]);
  }, []);
  return null;
}
