import styles from "./page.module.css";
import P from "@/components/ui/server/p";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "About Me – Jake Robb",
};

export default function About() {
  return (
    <div className={styles.page}>
      <h1>
        Hi, I&apos;m Jake. 👋🏻
      </h1>
      {/*insert photo here*/}
      <P>
        I&apos;ve been married to Rebecca since 2004. We have two daughters, Elizabeth and Amelia, and a rescued
        basset-doodle named Ruby. (At least, we think she&apos;s a basset-doodle. The DNA kit we sent in said 93% poodle
        and 7% shih-tzu, which can&apos;t be right.) We live in <a href="https://goo.gl/maps/QiRdUT4BceVZYZaR8">Okemos,
        Michigan</a>.
      </P>
      <P>
        I&apos;m a huge nerd with a thing for fast cars, alpine ski racing, home theater, taking pictures of my
        daughters, and pretty much anything high-tech. I dream of someday having the scheduling flexibility to pursue
        these interests more seriously. For now, I dabble and speculate.
      </P>
      <P>
        Professionally, I&apos;m a software engineer. I&apos;ve been writing computer programs since I was six years
        old, when my dad used <a href="https://archive.org/details/Kids_and_the_Commodore_64">a book</a> to introduce
        me to BASIC on our <a href="https://en.wikipedia.org/wiki/Commodore_64">Commodore 64</a>. I was hooked. I next
        learned <a href="https://hypercard.org/">HyperCard</a> on a classic Macintosh,
        <a href="https://en.wikipedia.org/wiki/GW-BASIC">GW-BASIC</a> on a PC running DOS,
        <a href="https://en.wikipedia.org/wiki/TI-BASIC">TI-BASIC</a> on the ubiquitous
        <a href="https://en.wikipedia.org/wiki/Comparison_of_Texas_Instruments_graphing_calculators">TI-8x and 9x series
        of graphing calculators</a>, and <a href="https://en.wikipedia.org/wiki/Visual_Basic_(classic)">Visual Basic
        (pre-.NET)</a> on Windows. By then it was time for college, and so I applied to and was almost immediately
        accepted by <a href="https://www.kettering.edu/">Kettering University</a>. I joined the Computer Science program
        there in 1999, where I learned Java (along with all the non-language-specific theory that one learns when
        studying CS). In the years since, I have learned, to varying degrees, AppleScript, Bash, Batch, C, C#, Groovy,
        Go, Haskell, JavaScript, Kotlin, Ladder logic, Objective-C, Object Pascal, Perl, PHP, PL/SQL, PowerShell,
        Python, Ruby, Scala, Swift, T/SQL, TypeScript, and VB.net. In total, that&apos;s twenty-nine languages. I wonder
        if I missed any!
      </P>
      <P>
        Kettering has a &ldquo;co-op&rdquo; program, in which every student is paired up with an employer, where they
        work in a field related to their degree. Students alternate between work and school every three months.
        Traditionally, students keep their co-op employer throughout all four years of school, and conclude their time
        with an extra-long work term in which they complete a thesis project and corresponding paper. I had two co-op
        employers; the first was V-Tec Systems -- a small business designing and building custom machines in Hastings,
        MI. I had fun and learned a lot, but everything was self-taught; I was the only software guy there. The owner
        taught me a couple things about programmable logic controllers (PLCs) and the strange
        <a href="https://en.wikipedia.org/wiki/Ladder_logic">ladder logic</a> programming language those use, and had me
        program a few customer machines. I also built a custom BOM/ERP application for the mechanical, electrical, and
        controls engineers to use when designing machines, for which I rolled my own object-relational mapping, before
        ever having encountered that concept in the wild, nor knowing what it was called.
      </P>
      <P>
        Two years into my co-op experience at V-Tec, my next opportunity came up. I was contacted by a man named Jason
        who was a partner in a software consultancy. He offered me a job building custom applications for clients. This
        was exciting &mdash; I&apos;d get to work with more experienced engineers on a variety of things! I gave notice
        at V-Tec that I would not be returning the following work term, then headed off to school to start my junior
        year.
      </P>
      <P>
        As my first semester as a Junior was wrapping up, I contacted Jason and asked when and where I should report for
        work. He apologized, said something had come up, and asked me to meet him at his home that Monday morning. This
        seemed odd, but I said OK, sure.
      </P>
      <P>
        When I showed up at Jason&apos;s house, he led me inside, and we had a seat in his home office. Jason then
        explained that he and his partner had had a falling-out, and that the consultancy had been dissolved. But, he
        had offered me a job, and he intended to uphold his end of the bargain, so he instead told me that he had an
        idea for a startup, and he wanted to hire me as his first employee. His background was in programming as well,
        so the two of us were going to build his vision together.
      </P>
      <P>
        Jason&apos;s idea was what eventually became MockDraftCentral.com &mdash; a website which allowed users to
        create and participate in mock fantasy drafts. Not fantasy leagues; there were a handful of businesses providing
        those. Jason wanted a way to practice the draft process that kicks off every fantasy league each year.
      </P>
      <P>
        We got the site off the ground, launched a paying membership, and together nurtured the site through its first
        few hundred paying customers. We built a set of smart, rules-based NPCs that would fill in empty slots in a mock
        draft, in case someone wanted to practice but didn&apos;t have enough human participants to make it realistic.
        We had a handful of different behaviors any given NPC might have -- aggressive, conservative, pragmatic, etc. It
        fell short of anything we&apos;d call AI or ML today, but was convincing enough for the time.
      </P>
      <P>
        I stuck with that job for two years, through college, at which point we parted ways &mdash; Jason couldn&apos;t
        afford to pay me what I felt I needed to kick off my post-college professional career. Jason sold the business
        to RotoWire shortly afterward, and MockDraftCentral.com redirects there today. Practice drafts remain a popular
        feature of the site.
      </P>
      <P>
        I bounced around looking for the right job after college, eventually settling at Sircon in 2005. Sircon was
        later acquired by <a href="https://www.vertafore.com/">Vertafore</a>, where I spent fourteen years building
        software for the insurance industry.
      </P>
      <P>
        In late 2019, I decided to pursue remote work, in hopes that I could find something more rewarding outside
        Michigan. I found what I was looking for in a Senior Software Engineer position at
        <a href="https://www.datastax.com/">DataStax</a>. Just in time, too, as everyone else had to start working from
        home a few months later as the COVID-19 pandemic changed everything.
      </P>
      <P>
        I stayed there almost three years, and then in mid-2022 I left and accepted a position as a Staff Software
        Engineer and Tech Lead at <a href="https://bitrise.io/">Bitrise</a>. I enjoyed that job thoroughly -- by far the
        most engaging and rewarding work I&apos;ve had, but unfortunately, VC funding dried up in 2022, and Bitrise was
        forced to lay off everyone working from the US (nearly a third of their workforce).
      </P>
      <P>
        After three months of job searching, I next landed at Automox, where I learned that desktop app development on
        Windows isn&apos;t really for me (nor was it what they hired me to do, but that is nonetheless mostly what I did
        while there), and in the Spring of 2024, I was again hit by cost-cutting layoffs.
      </P>
      <P>
        After Automox, I interviewed for about eight weeks before landing an offer from
        <a href="https://www.businesswire.com">Business Wire</a> in April 2024 as their first Principal Software
        Engineer. I&apos;ve been there almost a year as I write this, and I&apos;m enjoying it quite a bit. I lead the
        team responsible for our internal-facing software, much of which is implemented in ancient and/or proprietary
        technologies, and we&apos;re tasked with keeping the lights on while building modern replacements. It&apos;s a
        fun challenge.
      </P>
      <P>
        If you&apos;d like to know more about my education and work history, check out <a href="/resume.html">my
        resume</a>.
      </P>
      <a href="https://web.archive.org/web/20190706072604/https://meditationandmindfulnessforchildren.blogspot.com/"
         target="_blank">
        <figure>
          <img src="/adhd.png" alt="Cartoon humorously depicting the onslaught of sensory input into the ADHD mind" />
          <figcaption>
            &ldquo;Mindful or mind-ful,&rdquo; courtesy of a March 2013 post on the Meditation and Mindfulness for
            Children blog, the remnants of which can be found at archive.org.
          </figcaption>
        </figure>
      </a>
      <P>
        In 2019, I encountered a cartoon which, along with some other clues, led me to do some research, which in turn
        led me to suspect I have some degree of
        <a href="https://en.wikipedia.org/wiki/Attention_deficit_hyperactivity_disorder">ADHD</a> and
        <a href="https://en.wikipedia.org/wiki/Obsessive%E2%80%93compulsive_disorder">OCD</a>, with a possible hint of
        <a href="https://en.wikipedia.org/wiki/Autism_spectrum">ASD</a>. Fun, right? All of those are fairly common for
        computer programmers -- especially those who took to the profession young. In many ways, they&apos;re beneficial
        to my work.
      </P>
      <P>
        I worked with my doctor to arrange a test, and I&apos;ve now been diagnosed with ADHD (inattentive subtype) and
        am pursuing treatment. I was not diagnosed with OCD or ASD. Regardless, the cartoon accurately depicts the way I
        feel about all the things going on around me. Sounds, movement, smells, not-so-fleeting thoughts &mdash; it is a
        constant onslaught of sensory data which I must always fight if I am to have any hope of staying focused. I am
        eminently distractable. This is consistent with my diagnosis, and I&apos;m hoping that treatment will help.
      </P>
      <P>
        Since then, I have continued to work with my doctor on an appropriate medication and dosage. We started
        with a small dose of Concerta and worked upward until I felt like it was having an effect. We settled on what I
        understand is a fairly large extended-release dosage, and which I felt was working reasonably well. However, I
        recently listened to a <a href="https://overcast.fm/+Tr3-HY7wU">podcast episode</a> in which an ADHD sufferer
        started medication (Adderall in her case) and said that it was like &ldquo;clouds parting in my head&rdquo;
        (<a href="https://overcast.fm/+Tr3-HY7wU/6:23">@6:23 in the episode</a>). My experience with Ritalin was nothing
        like that; just a slight (imagined?) quieting of the &ldquo;noise&rdquo; and a corresponding slight improvement
        in my ability to focus. I followed up with my doctor, and we tried Adderall (no significant effect), Wellbutrin
        (no significant effect), Strattera (no significant effect), and Vyvanse (no significant effect). I have
        definitely not yet encountered that &ldquo;clouds parting&rdquo; effect I&apos;m searching for, let alone any
        noticeable effect. I&apos;ve been unmedicated for close to a year now. I get by, but I definitely still have
        days when I can&apos;t seem to focus on anything.
      </P>
      <P>
        This is a revised version of the original story, which I wrote before being diagnosed. I wrote it to help myself
        to accept it as truth, but also in the hopes that someone else suffering from similar problems might feel a
        touch less alone. With diagnosis, the former is no longer an issue, but I remain genuinely optimistic that
        someone else might benefit from reading about my experience.
      </P>
    </div>
  );
}
