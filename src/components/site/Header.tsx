"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { BOOK_INTRO_HREF, nav } from "@/content/home";
import { cn } from "@/lib/utils";
import logo from "@/assets/shift-core-tech-logo.png";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:pt-8">
      <div className="mx-auto max-w-[76rem] rounded-md bg-muted/85 shadow-[0_1px_0_0_var(--border)] backdrop-blur-md">
        <div className="relative flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center" aria-label="Shift Core Tech home">
            <Image
              src={logo}
              alt="Shift Core Tech"
              preload
              sizes="160px"
              className="h-8 w-auto object-contain"
            />
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-foreground/75 transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BOOK_INTRO_HREF}
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden h-9 px-4 text-sm sm:inline-flex",
              )}
            >
              Book an Intro
            </a>
            <button
              className="md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-border px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-foreground/80"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={BOOK_INTRO_HREF}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants({ size: "sm" }), "mt-2 w-full")}
              >
                Book an Intro
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
