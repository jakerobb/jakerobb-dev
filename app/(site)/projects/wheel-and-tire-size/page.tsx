import styles from "./page.module.css";
import {Metadata} from "next";
import MicroFrontend from "@/components/ui/client/micro-frontend";

export const metadata: Metadata = {
  title: "Wheel and Tire Size Calculator – Jake Robb",
};

export default function WheelAndTireSizePage() {

  return (
    <div className={styles.page}>
      <h1>Wheel and Tire Size Calculator</h1>
      <MicroFrontend app="car-calculators" view="wheel-and-tire-size"/>
    </div>
  );
}
