"use client";

import {useEffect, useState} from "react";
import {isLiveSite} from "@/lib/client/site";

const PROMOTE_URL = "https://github.com/jakerobb/jakerobb-dev/actions/workflows/promote.yml";

/** On the beta site, shows which version this is, and links to the workflow that promotes it to the real one. */
export default function BetaVersion() {
  const [version, setVersion] = useState<string>();

  useEffect(() => {
    if (isLiveSite()) return;
    // Only the published image has this file (see the Dockerfile).
    fetch("/version.json")
      .then((response) => response.ok ? response.json() : undefined)
      .then((file) => setVersion(file?.version))
      .catch(() => undefined);
  }, []);

  if (!version) return null;
  return (
    <a
      href={PROMOTE_URL}
      target="_blank"
      rel="noreferrer"
      title="Promote a version to jakerobb.dev"
      className="fixed right-0 bottom-0 z-50 rounded-tl bg-slate-800 px-2 py-1 font-mono text-xs text-white hover:underline"
    >
      Beta {version}
    </a>
  );
}
