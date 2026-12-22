import styles from "./page.module.css";
import {Metadata} from "next";
import MicroFrontend from "@/components/ui/client/micro-frontend";

export const metadata: Metadata = {
  title: "Network Designer – Jake Robb",
};

export default function NetworkDesignerPage() {

  return (
    <div className={styles.page}>
      <h1>Network Designer</h1>
      <MicroFrontend app="network-designer"/>
    </div>
  );
}
