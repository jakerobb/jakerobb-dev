import React from "react";
import BlogEntries from "@/components/ui/server/blog-entries";
import Card from "@/components/ui/server/card";
import Avatar from "@/components/ui/server/avatar";
import Cars from "@/components/ui/server/cars";
import Projects from "@/components/ui/server/projects";
import TopLinks from "@/components/ui/server/top-links";
import LegacyRedirect from "@/components/ui/client/legacy-redirect";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Jake Robb",
};

export default async function Home() {
  return (
    <div className="max-w-[50rem] lg:max-w-[102rem] p-4">
      <LegacyRedirect/>
      {/* On narrow screens, everything is in one column. On others, each card is three grid columns wide. The maximum width,
          above, leaves room for two cards side by side: Blog posts goes beside the others, and the last row takes any
          height it has left over, so it doesn't push them apart. */}
      <section
        className="grid gap-6 grid-cols-1 auto-rows-min items-start lg:grid-cols-[repeat(auto-fill,15rem)] lg:grid-rows-[auto_auto_1fr] lg:grid-flow-row-dense lg:justify-start">
        <div>
          <Avatar size={150}/>
        </div>

        <Card
          title="Jake Robb"
          subtitle="Hi, I'm Jake. This is my website. Have a look around!"
          className="w-full lg:max-w-[28rem] text-center lg:col-span-2"
          horizontal
        >
          {...TopLinks({iconSize: 50})}
        </Card>

        <Card title="Blog posts" className="w-full lg:w-[45rem] lg:col-span-3 lg:row-span-3">
          {...await BlogEntries({recent: 4, size: 50})}
        </Card>

        <Card title="Cars" className="w-full lg:w-[45rem] lg:col-span-3" horizontal>
          {...Cars({imageWidth: 100, imageHeight: 70})}
        </Card>

        <Card title="Projects" className="w-full lg:w-[45rem] lg:col-span-3" horizontal>
          {...Projects({iconSize: 95})}
        </Card>
      </section>
    </div>
  );
}
