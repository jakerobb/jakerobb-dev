import styles from "./page.module.css";
import {Metadata} from "next";
import MicroFrontend from "@/components/ui/client/micro-frontend";


export const metadata: Metadata = {
  title: "Speed and Gearing Calculator – Jake Robb",
};

export default function SpeedAndGearingPage() {

  return (
    <div className={styles.page}>
      <h1>Speed and Gearing Calculator</h1>
      <MicroFrontend app="car-calculators" view="speed-and-gearing"/>
    </div>
  );
}
