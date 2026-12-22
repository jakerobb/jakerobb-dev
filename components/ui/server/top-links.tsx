import React from "react";
import Icon from "@/components/ui/server/icon";

type TopLinkProps = {
  iconSize: number
  horizontal?: boolean
}

export default function TopLinks({iconSize, horizontal = false}: TopLinkProps) {
  const links = [
    {id: "about", label: "Bio", title: "About me", href: "/about", char: "👤"},
    {id: "elsewhere", label: "Elsewhere", title: "Find me on the web", href: "/elsewhere", char: "🌐"},
    {id: "meta", label: "Meta", title: "How this website was made", href: "/meta", char: "⚙️"},
    {id: "resume", label: "Resume", title: "Come on, you know what a resume is", href: "/resume.html", char: "💼", separateWindow: true}
  ];

  return links.map((link) => (
    <Icon key={link.id} size={iconSize} horizontal={horizontal} {...link} noActive />
  ));
}
