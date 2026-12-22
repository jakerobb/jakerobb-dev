import styles from "./page.module.css";
import P from "@/components/ui/server/p";

import {Metadata} from "next";

export const metadata: Metadata = {
  title: "About this Site – Jake Robb",
};

export default function Meta() {

  return (
    <div className={styles.page}>
      <h1>About this site</h1>
      <h2>Technology</h2>
      <P>
        This site is developed using Next.js. <a href="https://github.com/jakerobb/jakerobb-dev">Source code is in
        GitHub</a>. CI/CD uses GitHub Actions, with a combination of GHA hosted runners and self-hosted runners using
        ARC on my homelab Kubernetes cluster.
      </P>
      <P>
        It&apos;s hosted as pure static content on Cloudflare R2. I also run a beta version on my homelab cluster for
        testing purposes before I publish changes.
      </P>
      <P>
        Domain name services are provided by Cloudflare DNS.
      </P>
      <h2>Update cadence</h2>
      <P>
        This site is a labor of love, and it is not particularly high on my priority list. I update it when time permits
        &mdash; sometimes taking years between each update! I&apos;m not proud to say that the site was offline for more
        than a year, but it&apos;s back now, baby, and better than ever! Or something.
      </P>
      <h2>Linking</h2>
      <P>
        If you find any of the pages here valuable, I would love it if you linked to them, and I will do my best to keep
        URLs stable or at least provide redirects. Please don&apos;t hotlink my images without express permission. I
        reserve the right to break such hotlinks.
      </P>
      <h2>Contributions</h2>
      <P>
        If you just want to improve on what I have here without running your own server, I would love to receive pull
        requests. No promises on how quickly I&apos;ll respond, as this site is done entirely in my limited spare time.
      </P>
      <h2>Licensing</h2>
      <P>
        This site and its contents are &copy; 2019 Jake Robb (me), except where noted. The source is governed by the <a
        href="https://choosealicense.com/licenses/agpl-3.0/#">GNU Affero General Public License version 3.0
        (AGPLv3)</a>. At the time I chose it, this was the strongest available &ldquo;copyleft&rdquo; license, which
        feels like the right approach. I&apos;d appreciate feedback if anyone thinks this is a mistake.
      </P>
      <h2>Support Me</h2>
      <P>
        If you like what I&apos;ve done here and want to support me, thanks! I plan to set up a Patreon or similar in
        the near future, with expectations of generating approximately $0/year in income. If I&apos;m lucky, maybe
        someday I&apos;ll cover my DNS registration costs.
      </P>
    </div>
  );
}
