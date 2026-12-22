import styles from "./page.module.css";
import P from "@/components/ui/server/p";

import Image from "next/image";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "1987 Buick Grand National – Jake Robb",
};

export default function GrandNational() {

  return (
    <div className={styles.page}>
      <h1>1987 Buick Grand National</h1>
      <h2>Going fast with class</h2>
      <Image src="https://media.jakerobb.dev/images/gn/1.jpg"
             alt="1987 Buick Grand National" width={800} height={533}/>

      <P>
        This is our 1987 Buick Grand national, which I bought for my wife in 2005 as a first anniversary present.
      </P>
      {/* todo keep writing! */}
    </div>
  );
}
