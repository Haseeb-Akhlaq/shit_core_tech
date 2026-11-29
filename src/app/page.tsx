import type { Metadata } from "next";
import Image from "next/image";
import { type CSSProperties } from "react";
import { ChartNoAxesColumn, CodeXml, Compass, Linkedin, ListChecks } from "lucide-react";

import { Eyebrow } from "@/components/site/Eyebrow";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Reveal } from "@/components/site/Reveal";
import { HeroStats } from "@/components/site/home/HeroStats";
import { ProblemMarquee } from "@/components/site/home/ProblemMarquee";
import { Button } from "@/components/ui/button";
import {
  BOOK_INTRO_HREF,
  finalCta,
  hero,
  problem,
  services,
  team,
  type ServiceIcon,
  type TeamMember,
} from "@/content/home";
import { cn } from "@/lib/utils";
import logo from "@/assets/shift-core-tech-logo.png";

export const metadata: Metadata = {
  title: "Shift Core Tech · Enterprise AI Transformation",
  description: hero.subtitle,
  openGraph: {
    title: "Shift Core Tech · Enterprise AI Transformation",
    description: hero.subtitle,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const serviceIcons: Record<ServiceIcon, typeof Compass> = {
  audit: Compass,
  product: CodeXml,
  project: ListChecks,
  training: ChartNoAxesColumn,
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="dot-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_20%,transparent_80%)]" />
      {/* Soft diagonal light streaks */}
      <div className="absolute -left-24 -top-40 h-[52rem] w-44 -rotate-[38deg] bg-card blur-3xl" />
      <div className="absolute -left-4 -top-24 h-[44rem] w-16 -rotate-[38deg] bg-foreground/[0.035] blur-2xl" />
      <div className="absolute -right-10 -top-56 h-[50rem] w-52 -rotate-[38deg] bg-card blur-3xl" />
      <div className="absolute right-40 -top-40 h-[40rem] w-14 -rotate-[38deg] bg-foreground/[0.03] blur-2xl" />
    </div>
  );
}

// Headline words with a running index so each can be staggered on entrance.
const titleWords = hero.titleLines.map((line, l) =>
  line.split(" ").map((word, w) => ({
    word,
    index: hero.titleLines.slice(0, l).reduce((n, prev) => n + prev.split(" ").length, 0) + w,
  })),
);
const accentDelay = 150 + titleWords.flat().length * 70 + 150;

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroBackground />
      <div className="relative mx-auto max-w-[76rem] px-4 pb-20 pt-36 sm:pt-48">
        <HeroStats />

        <div className="flex flex-col items-center text-center">
          <h1 className="text-[2.4rem] font-semibold leading-[1.12] sm:text-5xl lg:text-[3.4rem]">
            {titleWords.map((line, l) => (
              <span key={l} className="block">
                {line.map(({ word, index }) => (
                  <span
                    key={index}
                    className="inline-block animate-blur-in"
                    style={delay(150 + index * 70)}
                  >
                    {word}&nbsp;
                  </span>
                ))}
                {l === titleWords.length - 1 ? (
                  <span
                    className="inline-block animate-blur-in text-primary"
                    style={delay(accentDelay)}
                  >
                    {hero.titleAccent}
                  </span>
                ) : null}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-[27rem] animate-blur-in text-base leading-relaxed text-muted-foreground"
            style={delay(800)}
          >
            {hero.subtitle}
          </p>

          <a
            href={BOOK_INTRO_HREF}
            className="chamfer mt-12 inline-flex animate-blur-in items-center rounded-md bg-primary px-7 py-3 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-10px_var(--primary)] transition-colors [--chamfer:12px] hover:bg-primary/90"
            style={delay(950)}
          >
            {hero.cta}
          </a>
        </div>

        <div className="mt-14 animate-blur-in" style={delay(1100)}>
          <LogoMarquee />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-28">
      <div className="mx-auto max-w-[76rem] px-4">
        <Reveal className="px-2 pb-20 pt-16 sm:px-20">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.15] sm:text-[2.75rem]">
            {services.titleLines[0]}
            <br />
            {services.titleLines[1]}
          </h2>
        </Reveal>

        <div className="grid border-y border-border sm:grid-cols-[5rem_1fr_5rem]">
          <div className="hatch-bg hidden sm:block" />
          <div className="sm:border-x sm:border-border">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {services.items.map((item, i) => {
                const Icon = serviceIcons[item.icon];
                return (
                  <Reveal
                    key={item.title}
                    delay={i * 90}
                    className={cn(
                      "border-border px-6 pb-9 pt-8 transition-colors hover:bg-card",
                      i > 0 && "border-t sm:border-t-0",
                      i % 2 === 1 && "sm:border-l",
                      i >= 2 && "sm:border-t lg:border-t-0",
                      i === 2 && "lg:border-l",
                    )}
                  >
                    <Icon className="size-7 text-primary" strokeWidth={1.5} />
                    <h3 className="mt-9 text-[15px] font-semibold tracking-normal">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.copy}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
          <div className="hatch-bg hidden sm:block" />
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problem" className="scroll-mt-28 overflow-hidden">
      <div className="relative mx-auto max-w-[76rem] px-4 pb-28 pt-24">
        {/* Frame side rules that fade out downwards */}
        <div className="absolute left-4 top-0 h-48 w-px bg-linear-to-b from-border to-transparent" />
        <div className="absolute right-4 top-0 h-48 w-px bg-linear-to-b from-border to-transparent" />

        <Reveal className="text-center">
          <Eyebrow>{problem.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">{problem.title}</h2>
          <p className="mx-auto mt-6 max-w-sm leading-relaxed text-muted-foreground">
            {problem.subtitle}
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-16">
          <ProblemMarquee rows={problem.rows} />
        </Reveal>
      </div>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        ) : (
          <div aria-hidden className="dot-bg absolute inset-0 grid place-items-center">
            <span className="font-mono text-5xl tracking-[0.08em] text-muted-foreground/60">
              {initials(member.name)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-4 p-6">
        <div>
          <h3 className="text-lg font-semibold tracking-normal">{member.name}</h3>
          <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.08em] text-primary">
            {member.role}
          </p>
          {member.bio && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
          )}
        </div>
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="shrink-0 text-muted-foreground transition-colors hover:text-primary"
          >
            <Linkedin className="size-4" />
          </a>
        )}
      </div>
    </article>
  );
}

function Team() {
  return (
    <section id="team" className="scroll-mt-28">
      <div className="mx-auto max-w-[76rem] px-4 pb-28">
        <Reveal className="text-center">
          <Eyebrow>{team.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">{team.title}</h2>
          <p className="mx-auto mt-6 max-w-sm leading-relaxed text-muted-foreground">
            {team.subtitle}
          </p>
        </Reveal>

        <div className="mx-auto mt-16 flex max-w-[66rem] flex-wrap justify-center gap-6">
          {team.members.map((member, i) => (
            <Reveal
              key={member.name}
              delay={(i % 3) * 90}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
            >
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contact" className="scroll-mt-28 px-4 py-24 sm:py-28">
      <Reveal className="mx-auto max-w-[66rem]">
        <div
          className="chamfer relative overflow-hidden rounded-lg text-primary-foreground [--chamfer:44px]"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.2 0.04 40) 0%, oklch(0.36 0.1 38) 55%, var(--primary) 100%)",
          }}
        >
          {/* Faint grid floor under the glowing mark */}
          <div
            aria-hidden
            className="absolute inset-y-0 right-0 hidden w-1/2 opacity-25 [background-image:linear-gradient(to_right,oklch(1_0_0/0.25)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.25)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] lg:block"
          />

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex flex-col">
              <h2 className="text-3xl font-medium leading-tight sm:text-[2.15rem]">
                {finalCta.titleLines[0]}
                <br className="hidden sm:block" /> {finalCta.titleLines[1]}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/75">
                {finalCta.copy}
              </p>
              <Button
                asChild
                size="lg"
                className="mt-14 self-start border border-primary-foreground/25 px-5"
              >
                <a href={BOOK_INTRO_HREF}>Book an Intro</a>
              </Button>
            </div>

            <div className="flex justify-center lg:pr-6">
              <Image
                src={logo}
                alt=""
                sizes="320px"
                className="h-14 w-auto opacity-95 [filter:brightness(0)_invert(1)_drop-shadow(0_0_6px_var(--primary))_drop-shadow(0_0_22px_var(--primary))] sm:h-16"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Services />
        <Problem />
        <Team />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
