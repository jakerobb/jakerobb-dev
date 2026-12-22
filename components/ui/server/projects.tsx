import Icon from "@/components/ui/server/icon";
import React from "react";

type ProjectsProps = {
  iconSize?: number
  horizontal?: boolean
}

export default function Projects({iconSize = 50, horizontal = false}: ProjectsProps) {
  const projects = [
    {id: "speed-and-gearing", label: "Speed and Gearing", title: "Visualizes the effect of gearing and tire size changes", href: "/projects/speed-and-gearing", char: "⚙️"},
    {id: "wheel-and-tire-size", label: "Wheel and Tire Size", title: "Visualizes wheel and tire size changes", href: "/projects/wheel-and-tire-size", char: "🛞"},
    {id: "track-fuel-economy", label: "Track Fuel Economy", title: "How much fuel will I use at a track day?", href: "/projects/track-fuel-economy", char: "⛽️"},
    {id: "network-designer", label: "Network Designer", title: "How do I design my network?", href: "/projects/network-designer", char: "️🖥️"}
  ];

  return projects.map(project => (
    <Icon key={project.id} size={iconSize} horizontal={horizontal} {...project} noActive />
  ));
}
