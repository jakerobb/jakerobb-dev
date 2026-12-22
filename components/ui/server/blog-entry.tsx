import React from "react";
import Link from "next/link";
import Icon from "./icon";

type BlogEntryProps = {
  id: string
  title: string
  date: string
  href: string
  char?: string
  imgSrc?: string
  tags?: string[]
  size?: number
  compact?: boolean
}

export default function BlogEntry({id, title, date, href, char, imgSrc, tags = [], size = 100, compact = false}: BlogEntryProps) {
  return compact ? (
      <Icon id={id} label={title} href={href} char={char} imgSrc={imgSrc} size={size} horizontal />
    ) : (
    <Link
      href={href}
      className="text-lg font-semibold text-sky-700 hover:no-underline focus:outline-none"
    >
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between border border-sky-100 bg-white rounded-lg p-2 px-3 sm:px-5 mb-3 hover:ring-2 hover:ring-sky-300 hover:no-underline rounded">
        <div className="flex flex-col p-1 pr-3">
          <Icon id={id} char={char} imgSrc={imgSrc} size={size} horizontal noHover/>
        </div>
        <div className="flex flex-col flex-1 text-left pl-3">
          <div className="text-sm text-slate-500">
            <time dateTime={date}>{new Date(date).toLocaleDateString('en-US', {timeZone: 'UTC'})}</time>
          </div>
          {title}
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full p-1 sm:w-auto sm:max-w-1/2 sm:justify-end sm:p-0 sm:pl-5">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-xs bg-sky-100 text-sky-700 px-2 py-1 rounded-full uppercase">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
