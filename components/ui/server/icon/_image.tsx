import Image from "next/image";
import React from "react";
import clsx from "clsx";

type IconImageProps = {
  imgSrc?: string
  char?: string
  alt: string
  title: string
  width: number
  height: number
  horizontal: boolean
  priority?: boolean
};

export default function IconImage({
                            imgSrc,
                            char,
                            alt,
                            title,
                            width,
                            height,
                            horizontal,
                            priority = false
                          }: IconImageProps) {
  if (imgSrc) {
    return (
        <div
        className={clsx("inline-block rounded-xl overflow-hidden", horizontal ? "mx-auto" : "")}
        style={{width, height}}
      >
        <Image
          src={imgSrc}
          alt={alt}
          title={title}
          width={width}
          height={height}
          className={clsx("rounded-xl", horizontal ? "mx-auto" : "")}
          unoptimized
          priority={priority}
        />
      </div>);
  } else if (char) {
    return (
      <span
        className="inline-block leading-none text-center"
        style={{fontSize: width}}
        title={title}
        aria-hidden="true"
      >
        {char}
      </span>
    );
  } else {
    throw new Error("IconImage: no imgSrc or char provided");
  }
}
