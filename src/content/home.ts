// All home-page copy lives here so it can be edited without touching layout code.
//
// NOTE: the stats, case studies and client descriptions below were copied from
// monkgroup.ai as requested. They describe Monk Group's results and clients —
// replace them with Shift Core Tech's own numbers before the site goes live.

import type { StaticImageData } from "next/image";

import case1 from "@/assets/case-1.jpg";
import case2 from "@/assets/case-2.jpg";
import case3 from "@/assets/case-3.jpg";
import heroStack from "@/assets/hero-stack.jpg";

/** Every "Book an Intro" button points here. Swap for the booking page/Calendly link later. */
export const BOOK_INTRO_HREF = "#contact";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Problem", href: "#problem" },
  { label: "Case Studies", href: "#case" },
];

export const hero = {
  pill: { text: "How we saved $312,120 annually with AI?", cta: "View Case", href: "#case" },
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

export const trusted = {
  title: "Trusted by 100+ companies around the world",
  clients: [
    "#1 Energy provider in Türkiye",
    "Türkiye’s top women’s fashion brand for 40+ years",
    "#1 Parkour business in Saudi Arabia",
    "South Africa's leading natural supplement provider",
    "America’s #1 partner in higher education",
    "Award-winning #1 dental group, 20+ branches, 3M+ patients treated",
    "25+ years of award-winning exhibition manufacturing",
    "One of Türkiye's biggest insurance brokerage firms",
    "Leading Lloyd's insurance broker, 15+ countries",
    "#1 in Estonia for custom software development",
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

const gallery = [
  { src: case1, alt: "CRM analytics dashboard" },
  { src: heroStack, alt: "Layered system architecture" },
  { src: case2, alt: "Automation workflow overview" },
  { src: case3, alt: "Integrated reporting view" },
];

const rotate = <T>(arr: T[], n: number) => [...arr.slice(n), ...arr.slice(0, n)];

export const caseStudies: CaseStudy[] = [
  {
    tag: "Energy",
    titleLines: ["$312,120 Saved", "Annually for EnerjiSA"],
    copyLines: ["Better investment strategies with", "AI powered analysis and reporting."],
    images: gallery,
  },
  {
    tag: "Insurance",
    titleLines: ["1,280 Wasted Hours", "Uncovered per Month"],
    copyLines: ["Hidden costs identified in just 28 days with", "AI Audit for Insurance Brokers"],
    images: rotate(gallery, 1),
  },
  {
    tag: "Healthcare",
    titleLines: ["88+ New Patient Bookings", "in a Single Month"],
    copyLines: [
      "24/7 instant responses boosted customer satisfaction and fueled",
      "consistent month-over-month growth in reservations.",
    ],
    images: rotate(gallery, 2),
  },
];

export const caseCta = "Learn how we can do the same for you →";

export const finalCta = {
  titleLines: ["Start Your Transformation with", "our 28-Days AI Audit!"],
  copy: "An AI assessment that uncovers growth opportunities and maps your path to intelligent transformation.",
};

export const footer = {
  tagline:
    "We help businesses adopt artificial intelligence with measurable results, from strategy to deployment.",
  newsletterTitle: "Subscribe for our newsletter",
  // Replace "#" with Shift Core Tech's real profiles.
  socials: [
    { label: "YouTube", href: "#", icon: "youtube" as const },
    { label: "LinkedIn", href: "#", icon: "linkedin" as const },
  ],
};
