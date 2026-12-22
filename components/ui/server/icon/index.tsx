"use client"

import Link from "next/link";
import React from "react";
import IconImage from "@/components/ui/server/icon/_image";
import IconLayout from "./_layout";
import clsx from "clsx";

type IconProps = {
  id: string
  label?: string
  imgSrc?: string
  char?: string
  href?: string
  onClick?: () => void
  alt?: string
  title?: string
  size?: number
  width?: number
  height?: number
  horizontal?: boolean
  noActive?: boolean
  noHover?: boolean
  priority?: boolean
  separateWindow?: boolean
};

export default function Icon({
                               id,
                               label,
                               imgSrc,
                               char,
                               href,
                               onClick,
                               alt = label,
                               title = alt,
                               size = 100,
                               width = size,
                               height = size,
                               horizontal = false,
                               noActive = false,
                               noHover = false,
                               priority = false,
                               separateWindow = false
                             }: IconProps) {
  if (!imgSrc && !char) {
    throw new Error("IconImage requires either `imgSrc` or `char`.");
  }

  const icon = (<IconImage
    imgSrc={imgSrc}
    char={char}
    alt={alt || ""}
    title={title === label ? "" : (title || "")}
    height={height}
    width={width}
    horizontal={horizontal}
    priority={priority}
  />);

  const content = (<IconLayout icon={icon} label={label} id={id} horizontal={horizontal}/>);

  if (href) {
    return (
      // Links that open a new window may point at plain files, which have no page data to prefetch.
      <Link href={href} prefetch={separateWindow ? false : undefined} target={separateWindow ? "_blank" : ""} title={title === label ? "" : title} className={
        clsx(
          "relative px-3 py-2 rounded-lg",
          horizontal ? "flex items-center gap-3" : "flex flex-col items-center",
          noHover ? "" : "hover:bg-slate-100"
        )
      }>
          {!noActive && (
            <span
              data-active-indicator
              aria-hidden="true"
              className="absolute left-0 top-1/2 -translate-y-1/2 h-10 w-2 rounded bg-sky-500"
            />
          )}
        {content}
      </Link>
    );
  } else if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title={title}
        className={clsx(
          "relative px-3 py-2 rounded-lg",
          horizontal ? "flex items-center gap-3" : "flex flex-col items-center",
          "hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
        )}
      >
        {content}
      </button>
    );
  } else {
    return content;
  }
}
