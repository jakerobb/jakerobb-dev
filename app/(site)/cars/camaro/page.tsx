import styles from "./page.module.css";
import P from "@/components/ui/server/p";

import Image from "next/image";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "2002 Camaro Z28 – Jake Robb",
};

export default function Camaro() {

  return (
    <div className={styles.page}>
      <h1>2002 Camaro Z28</h1>
      <h2>LS3-swapped and built for track day fun</h2>
      <Image src="https://media.jakerobb.dev/images/camaro/new/1.jpg"
             alt="My Camaro as it looked when I bought it" width={800} height={533} />

      <P>
        This is my 2002 Chevrolet Camaro Z28, which my wife purchased for me in 2005 as a first anniversary present. It
        was the first manual-transmission car I had ever owned, and I loved it from the moment I first drove it. The
        previous owner had done a few tasteful modifications, including an airbox lid and a Corsa cat-back exhaust. I
        paid $14,500 for it with about 45,000 miles on the odometer.
      </P>
      <P>
        The car was my summer daily driver until 2019. If there was snow or salt on the roads, it stayed parked. I
        tried a few different forms of racing and racing-ish events: first drag racing, then autocross, and finally
        HPDE.
      </P>
      <P>
        Drag racing was fun, but didn&apos;t really hook me. Lots of time spent waiting in line, and I didn&apos;t want
        to use drag radials for fear of breaking the rear differential, so I never really managed a great launch. My
        best 60-foot time was 2.2, with a best quarter-mile time of 13.21 seconds at 108.9 mph.
      </P>
      <P>
        One day, I was at an event at Milan Dragway. As I drove through the traps in fourth gear and went to brake, I
        found that the shifter was stuck in fourth gear!
      {/* todo keep writing! */}
      </P>
      <P>
        Next, I tried autocross. I had done this a few times in past cars. Great fun, but I really need several
        back-to-back laps to learn a course, and about the best you can hope for with autocross is five runs in a day.
        Plus, I never got the hang of looking at a million cones in a parking lot and seeing where I was supposed to go.
        It was cheap, fun, and pretty easy on the car, but I didn&apos;t feel like I was really getting anywhere.
      </P>
      <P>
        Finally, in 2015, I tried HPDE (High Performance Driver Education -- or Driving Event, depending on who you
        ask). I was hooked immediately. I went to an SCCA &ldquo;Track Night in America&rdquo; event at Gingerman
        Raceway, and I loved it. My coworker Conan (also a huge car enthusiast) joined me. He was between fun cars at
        the time, so we both drove the Camaro.
      </P>
      {/* todo keep writing! */}
    </div>
  );
}
