"use client"

import {usePathname} from "next/navigation";
import {LayoutGroup, motion, MotionConfig} from "framer-motion";
import React, {useEffect, useRef, useState} from "react";
import Avatar from "@/components/ui/server/avatar";

const MOTION_DURATION = 0.6; // seconds — controls both sidebar slide and shared element flights

type ShellProps = {
  sidebar: React.ReactNode;
  children: React.ReactNode;
};

export default function Shell({sidebar, children}: ShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const onHomePage = pathname === "/";
  const showSidebar = isDesktop ? !onHomePage : menuOpen;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);

    onChange();

    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (isDesktop || !menuOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [menuOpen, isDesktop]);

  // Close the menu once it has taken you somewhere, or when the window becomes narrow.
  const place = `${isDesktop} ${pathname}`;
  const [menuPlace, setMenuPlace] = useState(place);
  if (menuPlace !== place) {
    setMenuPlace(place);
    if (!isDesktop) setMenuOpen(false);
  }

  const floatingHead = (
    <motion.div
      initial={false}
      animate={{ opacity: menuOpen ? 0 : 1 }}
      className="fixed top-2 left-0 z-50"
    >
      <Avatar size={80} onClick={() => setMenuOpen(true)} />
    </motion.div>
  );

  const sidebarContent = (
    <>
      {/* Click-away overlay */}
      {!isDesktop && menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/5 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <motion.aside
        ref={sidebarRef}
        initial={false}
        animate={{
          width: showSidebar ? 256 : 0,
          paddingLeft: showSidebar ? 16 : 0,
          paddingRight: showSidebar ? 16 : 0,
          translateX: showSidebar ? 0 : "-100%"
        }}
        transition={{ type: "tween", duration: MOTION_DURATION }}
        className={`${isDesktop ? "relative shrink-0 shadow-lg" : "fixed inset-y-0 left-0 h-screen shadow-2xl"} overflow-y-auto border-r border-slate-200 bg-slate-100 z-50`}
        aria-hidden={showSidebar ? undefined : true}
        style={{ willChange: "width, padding", pointerEvents: showSidebar ? "auto" : "none" }}
      >
        {
          showSidebar && sidebar
        }
      </motion.aside>

      {!onHomePage && !isDesktop && !menuOpen && floatingHead}
    </>
  );

  return (
    // "decay" | "spring" | "keyframes" | "tween" | "inertia"
    <MotionConfig transition={{duration: MOTION_DURATION, type: "spring", bounce: 0.3}}>
      <LayoutGroup>
        <div className="min-h-screen flex bg-white text-slate-900">
          {sidebarContent}
          {/* Page content */}
          <div className="flex-1 min-w-0 bg-white">
            {onHomePage || isDesktop || (<div className="h-[100px] w-[100px] float-left m-1"/>)}
            <main>
              {children}
            </main>
          </div>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
