
import styles from "./page.module.css";
import P from "@/components/ui/server/p";

import Image from "next/image";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "1970 Buick Skylark – Jake Robb",
};

export default function Skylark() {

  return (
    <div className={styles.page}>
      <h1>1970 Buick Skylark</h1>
      <h2>It&apos;s not a real GSX</h2>
      <Image src="https://media.jakerobb.dev/images/gsx/1.jpg"
             alt="1970 Buick Skylark" width={800} height={533}/>

      <P>
        This is my father-in-law&apos;s 1970 Buick Skylark.
      </P>
      {/* todo keep writing! */}
    </div>
  );
}
