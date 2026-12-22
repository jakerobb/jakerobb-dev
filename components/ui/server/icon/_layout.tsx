'use client'
import React from "react";
import {motion} from "framer-motion";

type IconLayoutProps = {
  icon: React.ReactNode;
  label?: string;
  id: string;
  horizontal: boolean;
};

export default function IconLayout({id, icon, label, horizontal}: IconLayoutProps) {
  const containerClasses = horizontal ? "flex items-center" : "flex flex-col items-center";
  const labelClasses = horizontal ? "ml-2 text-sm" : "mt-2 mb-0 text-sm text-center";
  return <div className={containerClasses}>
    <motion.div layoutId={`icon-${id}`}>
      {icon}
    </motion.div>
    {label &&
      <motion.span layoutId={`label-${id}`} className={labelClasses}>
        {label}
      </motion.span>
    }
  </div>;
}
