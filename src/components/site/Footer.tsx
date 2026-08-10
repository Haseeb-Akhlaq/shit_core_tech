import Image from "next/image";

import { Button } from "@/components/ui/button";
import logo from "@/assets/shift-core-tech-logo.png";

const columns = [
  {
    title: "Services",
    links: ["HubSpot Services", "AI-Tech", "Industries", "Integration"],
  },
  { title: "About", links: ["About Us", "Case Studies", "Blog"] },
  { title: "Legal", links: ["Terms & Conditions", "Privacy Policy", "Contact"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-soft">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Image
              src={logo}
              alt="Shift Core Tech"
              className="h-12 w-auto object-contain object-left"
            />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Revenue systems implemented right — CRM, automation, and integrations that teams
              actually use.
            </p>
            <Button className="mt-6 rounded-md">Book a Strategy Call</Button>
            <p className="mt-8 text-xs uppercase tracking-widest text-muted-foreground">
              Official Expert Partners at:
            </p>
            <div className="mt-3 flex items-center gap-4 text-sm font-semibold text-muted-foreground">
              <span>HubSpot</span>
              <span>Make</span>
              <span>Aircall</span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Core AI Advisers. All rights reserved.</p>
          <p>Built for growing revenue teams.</p>
        </div>
      </div>
    </footer>
  );
}
