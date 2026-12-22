"use client";

import {useEffect, useState} from "react";
import {isLiveSite} from "@/lib/client/site";

/** On the beta site, shows which version this is, for promoting it to the real one. */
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
    <div className="fixed right-0 bottom-0 z-50 rounded-tl bg-slate-800 px-2 py-1 font-mono text-xs text-white">
      Beta {version}
    </div>
  );
}
