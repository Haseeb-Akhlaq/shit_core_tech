import Image from "next/image";
import { Linkedin, Youtube } from "lucide-react";

import { NewsletterForm } from "@/components/site/NewsletterForm";
import { footer } from "@/content/home";
import logo from "@/assets/shift-core-tech-logo.png";

const socialIcons = { youtube: Youtube, linkedin: Linkedin };

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[76rem] px-6 pb-8 pt-20">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Image
              src={logo}
              alt="Shift Core Tech"
              sizes="200px"
              className="h-10 w-auto object-contain object-left brightness-0 invert"
            />
            <p className="mt-6 text-sm leading-relaxed text-background/55">{footer.tagline}</p>
            <div className="mt-10 flex items-center gap-3">
              {footer.socials.map(({ label, href, icon }) => {
                const Icon = socialIcons[icon];
                return (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="text-background/55 transition-colors hover:text-background"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="w-full max-w-sm">
            <h3 className="text-lg font-medium">{footer.newsletterTitle}</h3>
            <NewsletterForm />
          </div>
        </div>

        <p className="mt-20 text-sm text-background/45">
          © {new Date().getFullYear()} Shift Core Tech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
