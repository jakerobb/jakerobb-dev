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
        GitHub</a>. At the time of writing, I don&apos;t have CI/CD set up. I plan to do so using GitHub Actions. I used
        to use BitBucket Pipelines, but I like GHA a lot better.
      </P>
      <P>
        It&apos;s hosted, alongside some other projects, on a three-node Kubernetes cluster at
        <a href="https://www.linode.com/">Linode</a>. The content is served by
        <a href="https://github.com/nginx/nginx">nginx</a> (with my Dockerfile pointing at
        <a href="https://hub.docker.com/_/nginx/tags?page=1&name=stable-alpine&ordering=-name">nginx:stable-alpine</a>).
      </P>
      <P>
        Domain name services are provided by <a href="https://www.hover.com">Hover</a>. I intend to move to Cloudflare
        DNS, as they have an API.
      </P>
      <P>
        Kubernetes ingress with TLS termination is also implemented with nginx, using certificates generated using
        <a href="https://letsencrypt.org/">Let&apos;s Encrypt</a>. I use cert-manager to automate this.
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
        This site and its contents are &copy; 2019 Jake Robb (me). The source is governed by the <a
        href="https://choosealicense.com/licenses/agpl-3.0/#">GNU Affero General Public License version 3.0
        (AGPLv3)</a>. At the time I chose it, this was the strongest available &ldquo;copyleft&rdquo; license, which
        feels like the right approach. I&apos;d appreciate feedback if anyone thinks this is a mistake.
      </P>
      <h2>Support Me</h2>
      <P>
        If you like what I&apos;ve done here and want to support me, thanks! I plan to set up a Patreon or similar in
        the near future, with expectations of generating approximately $0/year in income. If I&apos;m lucky, maybe
        someday I&apos;ll cover my $5/month in hosting costs.
      </P>
    </div>
  );
}
