import React from "react";
import styles from "./sidebar.module.css";
import BlogEntries from "@/components/ui/server/blog-entries";
import Avatar from "@/components/ui/server/avatar";
import Cars from "@/components/ui/server/cars";
import Projects from "@/components/ui/server/projects";
import TopLinks from "@/components/ui/server/top-links";
import SidebarHighlighter from "./_highlighter";

export default async function Sidebar() {
  const iconSize = 35;
  const imageHeight = iconSize;
  const imageWidth = iconSize * 1.5; // 3:2 aspect ratio

  return <>
    <SidebarHighlighter/>
    <Avatar size={150} href="/" noActive noHover/>

    <nav className="flex flex-col gap-1">
      <TopLinks iconSize={iconSize} horizontal/>

      <div className={styles.sidebarHeading}>
        Blog
      </div>
      <BlogEntries recent={3} size={iconSize} compact/>

      <div className={styles.sidebarHeading}>
        Cars
      </div>
      <Cars imageHeight={imageHeight} imageWidth={imageWidth} horizontal/>

      <div className={styles.sidebarHeading}>
        Projects
      </div>
      <Projects iconSize={iconSize} horizontal/>
    </nav>
  </>;
}
