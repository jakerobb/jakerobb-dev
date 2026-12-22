"use client";

import {useEffect, useRef, useState} from "react";
import {isLiveSite} from "@/lib/client/site";

const APPS_URL = process.env.NEXT_PUBLIC_APPS_URL || "https://apps.jakerobb.dev";

// What each app's remote.js provides. It's described in the README of the app's repository.
type Remote = {
  mount(element: HTMLElement, view?: string): Promise<() => void>;
}

type Props = {
  app: "car-calculators" | "network-designer";
  view?: string;
}

async function loadRemote(app: Props["app"]): Promise<Remote> {
  const channel = isLiveSite() ? "live" : "beta";
  return import(/* turbopackIgnore: true */ /* webpackIgnore: true */ `${APPS_URL}/${app}/${channel}/remote.js`);
}

/** Loads an app that's built and released from its own repository, and draws it here. */
export default function MicroFrontend({app, view}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    // The app gets an element of its own, which this component's React never looks inside.
    const element = document.createElement("div");
    containerRef.current?.append(element);
    let removed = false;
    let unmount: (() => void) | undefined;

    loadRemote(app)
      .then((remote) => removed ? undefined : remote.mount(element, view))
      .then((result) => {
        unmount = result;
        if (removed) unmount?.();
        else setStatus("ready");
      })
      .catch((error) => {
        console.error(`Could not load ${app}`, error);
        if (!removed) setStatus("failed");
      });

    return () => {
      removed = true;
      unmount?.();
      element.remove();
    };
  }, [app, view]);

  return (
    <>
      <div ref={containerRef}/>
      {status === "loading" && <p role="status">Loading…</p>}
      {status === "failed" && <p role="alert">This didn&apos;t load. Reloading the page may help.</p>}
      <noscript><p>This needs JavaScript.</p></noscript>
    </>
  );
}
