'use client'

import React, {useState} from "react";
import styles from "./wiggler.module.css";

export default function Wiggler({children}: { children: React.ReactNode }) {
  const [wiggle, setWiggle] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4 mb-4">
      <div
        onClick={() => {
          setWiggle(true);
          setTimeout(() => setWiggle(false), 750);
        }}
        className={`${wiggle ? styles.wiggle : ""} inline-block origin-center will-change-transform cursor-pointer select-none`}
      >
        {children}
      </div>
    </div>
  );
}
