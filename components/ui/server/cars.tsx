import React from "react";
import Icon from "@/components/ui/server/icon";

type CarsProps = {
  imageWidth?: number
  imageHeight?: number
  iconSize?: number
  horizontal?: boolean
}

export default function Cars({iconSize = 50, imageWidth = iconSize, imageHeight = iconSize, horizontal = false}: CarsProps) {
  const cars = [
    { id: "camaro", label: "2002 Camaro Z28", title: "LS3-swapped and built for HPDE", href: "/cars/camaro", imgSrc: "/camaro-small.png" },
    { id: "gn", label: "1987 Grand National", title: "Stealthy street cruiser", href: "/cars/gn", imgSrc: "/gn-small.png" },
    { id: "gsx", label: "1970 Skylark", title: "Supercharged and fuel injected 462ci big-block Buick. It's my father-in-law's, and it's awesome!", href: "/cars/gsx", imgSrc: "/gsx-small.png" },
    { id: "other-cars", label: "Others", title: "Other cars I've owned", href: "/cars/others", imgSrc: "/tourx-small.png" }
  ];

  return cars.map(car => (
    <Icon key={car.id} width={imageWidth} height={imageHeight} horizontal={horizontal} {...car} noActive/>
  ));
}
