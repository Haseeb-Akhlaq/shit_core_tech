// All home-page copy lives here so it can be edited without touching layout code.
//
// NOTE: the hero stats below were copied from monkgroup.ai as requested. They
// describe Monk Group's results — replace them with Shift Core Tech's own
// numbers before the site goes live.

import type { StaticImageData } from "next/image";

/** Every "Book an Intro" button points here. Swap for the booking page/Calendly link later. */
export const BOOK_INTRO_HREF = "#contact";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Problem", href: "#problem" },
  { label: "Team", href: "#team" },
];

export const hero = {
  titleLines: ["AI Transformation that", "Delivers Measurable"],
  titleAccent: "ROI",
  subtitle:
    "We help businesses adopt artificial intelligence with measurable results, from strategy to deployment.",
  cta: "Start Your AI Revolution →",
};

export type StatIcon = "scatter" | "network" | "globe" | "handshake";

export type StatCard = {
  icon: StatIcon;
  /** Each card alternates between these two stats. */
  stats: [{ value: string; label: string }, { value: string; label: string }];
};

export const heroStats: { left: StatCard[]; right: StatCard[] } = {
  left: [
    {
      icon: "scatter",
      stats: [
        { value: "6x ROI in 4 Weeks", label: "Enterprise Value" },
        { value: "+%50 Productivity", label: "Business Impact" },
      ],
    },
    {
      icon: "handshake",
      stats: [
        { value: "%32 Close Rate", label: "For Call Centers" },
        { value: "%75 Conversion", label: "Business Success" },
      ],
    },
  ],
  right: [
    {
      icon: "network",
      stats: [
        { value: "+%63 Performance", label: "Enterprise Value" },
        { value: "+%53 Happy", label: "Business Impact" },
      ],
    },
    {
      icon: "globe",
      stats: [
        { value: "4x ROI in 3 Weeks", label: "Enterprise Value" },
        { value: "+%74 Free Time", label: "Business Impact" },
      ],
    },
  ],
};

export type ServiceIcon = "audit" | "product" | "project" | "training";

export const services = {
  eyebrow: "Services",
  titleLines: ["Your Trusted Companion", "for AI Transformation"],
  items: [
    {
      icon: "audit" as ServiceIcon,
      title: "AI Audit",
      copy: "Determine company needs and define the AI roadmap.",
    },
    {
      icon: "product" as ServiceIcon,
      title: "Product Development",
      copy: "Products are developed based on company needs.",
    },
    {
      icon: "project" as ServiceIcon,
      title: "Project Management",
      copy: "Cost calculation and ROI tracking are managed.",
    },
    {
      icon: "training" as ServiceIcon,
      title: "Training",
      copy: "Employees are trained 45-day adaptation program.",
    },
  ],
};

export const problem = {
  eyebrow: "The Problem",
  title: "Hidden Barriers of AI Success",
  subtitle:
    "Running a AI transformation comes with endless questions about ROI, efficiency and growth.",
  rows: [
    [
      "How are the products budgeted?",
      "Which products are more suitable for which industries?",
      "Is my company’s IT ready for integration?",
    ],
    [
      "How is the expected ROI of the products calculated?",
      "How to evaluate your ROI?",
      "Are the products aligned with the company’s needs?",
    ],
    ["Where to start?", "How is data security ensured in AI?"],
  ],
};

export type CaseStudy = {
  tag: string;
  titleLines: [string, string];
  copyLines: [string, string];
  images: { src: StaticImageData; alt: string }[];
};

// Case studies are hidden for now. Add entries here and render <CaseCarousel> in
// src/app/page.tsx to bring the section back.

export const caseCta = "Learn how we can do the same for you →";

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  /** Portrait photo, ideally 4:5 (e.g. 800×1000). Put it in src/assets/team/ and import it above. Without one, the card shows the person's initials. */
  photo?: StaticImageData;
  linkedin?: string;
};

export const team: {
  eyebrow: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
} = {
  eyebrow: "The Team",
  title: "Meet the Team",
  subtitle: "The people behind your AI transformation, from the first audit to deployment.",
  // Optional per person: bio, photo (import from src/assets/team/) and linkedin URL.
  members: [
    { name: "Haseeb Akhlaq", role: "AI Transformation Partner" },
    { name: "Luke Hardy", role: "AI Transformation Partner" },
    { name: "Harry Mishon", role: "AI Transformation Partner" },
  ],
};

export const finalCta = {
  titleLines: ["Start Your Transformation with", "our 28-Days AI Audit!"],
  copy: "An AI assessment that uncovers growth opportunities and maps your path to intelligent transformation.",
};

export const footer = {
  tagline:
    "We help businesses adopt artificial intelligence with measurable results, from strategy to deployment.",
  address: "Gordon Mews, Unit 2 Gordon Rd, Brighton and Hove, Brighton BN41 1HU",
  // Replace "#" with Shift Core Tech's real profiles.
  socials: [
    { label: "YouTube", href: "#", icon: "youtube" as const },
    { label: "LinkedIn", href: "#", icon: "linkedin" as const },
  ],
};
