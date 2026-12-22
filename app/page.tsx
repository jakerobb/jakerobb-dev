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
    <div className="mx-auto p-4">
      <LegacyRedirect/>
      {/* Hero: avatar + About card */}
      <section
        className="grid gap-6 auto-rows-min [grid-template-columns:repeat(auto-fill,15rem)] grid-flow-row-dense justify-start items-start">
        <div className="col-span-3 lg:col-span-1">
          <Avatar size={150}/>
        </div>

        <Card
          title="Jake Robb"
          subtitle="Hi, I'm Jake. This is my website. Have a look around!"
          className="w-full lg:max-w-[28rem] text-center col-span-3 lg:col-span-2"
          horizontal
        >
          {...TopLinks({iconSize: 50})}
        </Card>

        <Card title="Blog posts" className="w-full lg:w-[45rem] col-span-3 row-span-2">
          {...await BlogEntries({recent: 4, size: 50})}
        </Card>

        <Card title="Cars" className="w-full lg:w-[45rem] col-span-3" horizontal>
          {...Cars({imageWidth: 100, imageHeight: 70})}
        </Card>

        <Card title="Projects" className="w-full lg:w-[45rem] col-span-3" horizontal>
          {...Projects({iconSize: 95})}
        </Card>
      </section>
    </div>
  );
}
