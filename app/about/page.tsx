import { Experience } from "@/components/about/experience";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      {/* <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section> */}

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="border-foreground/5 bg-foreground/1.5 dark:bg-foreground/3 rounded-4xl border p-8 sm:p-12">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Abduhamid
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight sm:text-[18px]">
              <p>
                A{" "}
                <strong className="text-foreground font-semibold">
                  front-end developer
                </strong>{" "}
                with 3.5+ years of experience building web applications in{" "}
                <strong className="text-foreground font-semibold">
                  React, Vue.js, and TypeScript
                </strong>
                . I specialize in{" "}
                <strong className="text-foreground font-semibold">
                  interactive maps and data-intensive interfaces
                </strong>
                , and I&rsquo;m comfortable on the backend too—Node.js,
                Express.js/NestJS, and SQL—so I can own a feature from API to
                pixel.
              </p>
              <p>
                My interest in this work started with the tools that run real
                operations. I gravitated toward products where interface quality
                directly affects how fast someone can act—dispatch boards,{" "}
                <strong className="text-foreground font-semibold">
                  fleet tracking, compliance logs
                </strong>
                . That pulled me toward{" "}
                <strong className="text-foreground font-semibold">
                  performant, data-heavy UIs
                </strong>
                : virtualized tables, real-time updates, and maps that stay
                responsive at scale.
              </p>
              <p>
                Currently at{" "}
                <strong className="text-foreground font-semibold">
                  Longhorn Logistics Group
                </strong>
                , I&rsquo;m building a real-time driver-tracking system that
                processes GPS updates for 1,000+ drivers and migrating a legacy
                Vue.js application to React. I&rsquo;m always looking for
                opportunities to{" "}
                <strong className="text-foreground font-semibold">
                  build fast, maintainable interfaces that make complex data
                  feel simple
                </strong>
                .
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Experience />
            {/* <Education /> */}
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
