import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/core-ai-advisers-logo.png.asset.json";

const nav = [
  { label: "Services", dropdown: true },
  { label: "Resources", dropdown: true },
  { label: "Contact", dropdown: false },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center">
          <img
            src={logoAsset.url}
            alt="Core AI Advisers"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-1 text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {item.label}
              {item.dropdown ? <ChevronDown className="size-3.5 opacity-60" /> : null}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button size="sm" className="hidden rounded-md sm:inline-flex">
            Book a Call
          </Button>
          <button
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <span key={item.label} className="text-sm text-foreground/80">
                {item.label}
              </span>
            ))}
            <Button size="sm" className="mt-2 w-full rounded-md">
              Book a Call
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
