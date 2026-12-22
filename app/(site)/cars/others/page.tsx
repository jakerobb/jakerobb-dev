
import styles from "./page.module.css";
import P from "@/components/ui/server/p";

import Image from "next/image";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Other cars – Jake Robb",
};

export default function OtherCars() {

  return (
    <div className={styles.page}>
      <h1>Our other cars</h1>
      <Image src="https://media.jakerobb.dev/images/tourx/1.png"
             alt="2018 Buick Regal TourX" width={800} height={533}/>

      <P>
        This is our 2018 Buick Regal TourX.
      </P>
      {/* todo keep writing! */}
    </div>
  );
}
