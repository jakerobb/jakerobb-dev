import React from "react";
import Icon from "@/components/ui/server/icon";
import Wiggler from "@/components/ui/client/wiggler";

type AvatarProps = {
  size?: number
  href?: string
  onClick?: () => void
  noActive?: boolean
  noHover?: boolean
};

export default function Avatar({size = 150, href, onClick, noActive, noHover}: AvatarProps) {
  const icon = <Icon
    id="avatar"
    href={href}
    onClick={onClick}
    imgSrc="/memoji.png"
    width={size}
    height={size * 1.05}
    noActive={noActive}
    noHover={noHover}
    priority
  />;

  if (href || onClick) {
    return icon;
  } else {
    return <Wiggler>{icon}</Wiggler>
  }
}
