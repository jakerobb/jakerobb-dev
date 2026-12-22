import styles from "./page.module.css";
import {Metadata} from "next";
import MicroFrontend from "@/components/ui/client/micro-frontend";

export const metadata: Metadata = {
  title: "Track Fuel Economy Calculator – Jake Robb",
};

export default function TrackFuelEconomyPage() {

  return (
    <div className={styles.page}>
      <h1>Track Fuel Economy Calculator</h1>
      <MicroFrontend app="car-calculators" view="track-fuel-economy"/>
    </div>
  );
}
