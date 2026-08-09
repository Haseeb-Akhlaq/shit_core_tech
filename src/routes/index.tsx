import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import heroStack from "@/assets/hero-stack.jpg";
import case1 from "@/assets/case-1.jpg";
import case2 from "@/assets/case-2.jpg";
import case3 from "@/assets/case-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Core AI Advisers — Revenue Systems, Implemented Right" },
      {
        name: "description",
        content:
          "CRM setup, manual work automation, and systems integration for growing teams. Live in weeks, not months.",
      },
      {
        property: "og:title",
        content: "Core AI Advisers — Revenue Systems, Implemented Right",
      },
      {
        property: "og:description",
        content:
          "We fix broken revenue systems: implementation, automation, and integration without the mess, delays, or rework.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const logos = ["Qwilr", "aircall", "HubSpot", "glean", "Claude", "CLOSEBOT"];

const services = [
  {
    title: "CRM setup & repair",
    copy: "Pipelines, ownership, follow-ups, reporting. Your CRM shows reality — and your team actually uses it.",
    items: ["Pipeline design", "Lifecycle stages", "Owner routing", "Reporting"],
  },
  {
    title: "Manual work automation",
    copy: "Follow-ups, data entry, documents, internal answers — handled by automation and AI.",
    items: ["Follow-up sequences", "Data enrichment", "Document generation", "AI agents"],
  },
  {
    title: "Systems integration",
    copy: "CRM, accounting, forms, AI — one connected system built to scale. No double entry. No guessing.",
    items: ["Two-way sync", "Accounting", "Forms & web", "Custom APIs"],
  },
];

const cases = [
  {
    img: case1,
    title: "Building a professional sales operation for Theatre Safe Australia",
  },
  { img: case2, title: "Structuring 450+ monthly leads into a sales engine" },
  { img: case3, title: "How Roam Immigration Law built a smarter HubSpot foundation" },
];

const benefits = [
  { title: "Systems are actually used", copy: "Simple workflows, and no unnecessary complexity." },
  { title: "Live in weeks, not months", copy: "Fast implementation without endless planning." },
  { title: "Full control", copy: "You know what's happening, and what needs attention." },
  { title: "Reliable implementation", copy: "Built cleanly, and easy to maintain over time." },
];

const stats = [
  { value: "75+", label: "Companies implemented" },
  { value: "95%", label: "Client satisfaction rate" },
  { value: "8", label: "Certifications held" },
  { value: "4 weeks", label: "Avg. go-live time" },
];

const process = [
  {
    step: "01",
    title: "Audit & scope",
    copy: "We review your current systems, identify gaps, and define exactly what needs to be fixed.",
  },
  {
    step: "02",
    title: "Build & implement",
    copy: "We configure the CRM, automation, and integrations — using your real data and workflows.",
  },
  {
    step: "03",
    title: "Train & hand over",
    copy: "Your team gets trained, documentation is delivered, and systems go live.",
  },
];

function Index() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
            <div>
              <p className="text-sm text-muted-foreground">Trusted by companies worldwide</p>
              <h1 className="mt-5 text-5xl font-semibold leading-[1.05] sm:text-6xl">
                Revenue systems.
                <br />
                <span className="text-primary">Implemented right.</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                We help growing teams replace spreadsheets, manual work, and siloed tools
                with systems that create visibility, speed, and control.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" className="rounded-md">
                  Book a Strategy Call
                </Button>
                <Button size="lg" variant="secondary" className="rounded-md">
                  Free systems audit
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroStack}
                alt="Exploded view of layered revenue system components"
                width={1264}
                height={1008}
                className="w-full max-w-xl mix-blend-multiply"
              />
            </div>
          </div>

          {/* Logo strip */}
          <div className="relative mx-auto max-w-7xl border-t border-border px-6">
            <div className="grid grid-cols-2 divide-x divide-border sm:grid-cols-3 lg:grid-cols-6">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="flex h-20 items-center justify-center text-lg font-semibold text-muted-foreground/60"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Audit form */}
        <section className="relative overflow-hidden border-b border-border bg-surface-soft">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
          <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Get a free <span className="text-primary">system audit</span>
            </h2>
            <form
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSent(true);
              }}
            >
              <Input
                type="email"
                required
                placeholder="jane@finance.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-card"
              />
              <Button type="submit" className="h-11 rounded-md px-6">
                {sent ? "Sent" : "Submit"}
              </Button>
            </form>
            <p className="mt-4 text-sm text-muted-foreground">
              {sent
                ? "Thanks — your implementation plan is on its way."
                : "Enter your email to get a free HubSpot implementation plan"}
            </p>
          </div>
        </section>

        {/* Services */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <p className="text-sm uppercase tracking-widest text-primary">Services</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold sm:text-5xl">
              We fix broken revenue systems.
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Implementation, automation, and integration — without the mess, delays, or
              rework.
            </p>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {services.map((s) => (
                <article
                  key={s.title}
                  className="flex flex-col rounded-xl border border-border bg-card p-8 transition-shadow hover:shadow-[0_20px_50px_-30px_oklch(0.4_0.08_50/0.5)]"
                >
                  <div className="mb-8 grid gap-2 rounded-lg bg-surface-soft p-5">
                    {s.items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 rounded-md bg-card px-3 py-2 text-sm text-muted-foreground shadow-sm"
                      >
                        <Check className="size-3.5 text-primary" />
                        {item}
                      </div>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {s.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section className="border-b border-border bg-surface-soft">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-widest text-primary">
                  Case Studies
                </p>
                <h2 className="mt-4 max-w-xl text-4xl font-semibold sm:text-5xl">
                  45+ ambitious companies became efficient
                </h2>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Read all case studies <ArrowRight className="size-4" />
              </a>
            </div>
            <p className="mt-4 max-w-xl text-muted-foreground">
              We implemented systems that teams actually use — with measurable impact on
              revenue and time.
            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {cases.map((c) => (
                <a
                  key={c.title}
                  href="#"
                  className="group overflow-hidden rounded-xl border border-border bg-card"
                >
                  <img
                    src={c.img}
                    alt={c.title}
                    loading="lazy"
                    width={702}
                    height={600}
                    className="aspect-[7/6] w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-primary">
                      Read company&apos;s story
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits + stats */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <p className="text-sm uppercase tracking-widest text-primary">Benefits</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
              What happens when your systems are implemented properly
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Clear ownership, less manual work, and systems that don&apos;t fall apart as
              you grow.
            </p>

            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b) => (
                <div key={b.title} className="bg-card p-8">
                  <h3 className="text-base font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{b.copy}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-8 rounded-xl bg-surface-soft p-10 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-4xl font-semibold text-primary">{s.value}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="border-b border-border bg-surface-soft">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <p className="text-sm uppercase tracking-widest text-primary">Process</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">How it works</h2>
            <p className="mt-4 text-muted-foreground">A simple process, built to ship.</p>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {process.map((p) => (
                <div key={p.step} className="rounded-xl border border-border bg-card p-8">
                  <span className="text-sm font-semibold text-primary">{p.step}</span>
                  <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center">
            <blockquote className="text-xl font-medium leading-relaxed sm:text-2xl">
              &ldquo;What stood out about Core AI Advisers was that they understood immigration law
              isn&apos;t like other industries. They didn&apos;t just configure HubSpot —
              they built something that reflects how our sales process actually
              works.&rdquo;
            </blockquote>
            <p className="mt-8 font-semibold">Rebecca Spoor</p>
            <p className="text-sm text-muted-foreground">
              Head of Sales &amp; Partnerships, Roam Immigration Law
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-widest text-primary">Contact</p>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                Ready to fix your systems?
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Book a call and we&apos;ll review your setup, gaps, and next steps.
              </p>
              <Button size="lg" className="mt-8 rounded-md">
                Book a Strategy Call
              </Button>
            </div>
            <img
              src={heroStack}
              alt="Layered system components"
              loading="lazy"
              width={1264}
              height={1008}
              className="w-full max-w-md justify-self-end mix-blend-multiply"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
