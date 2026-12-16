import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Youtube, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { company, socialLinks } from "@/content/site";

import { Logo } from "./Logo";
import { Container } from "./Section";

const socialIcons: Record<(typeof socialLinks)[number]["label"], LucideIcon> = {
  LinkedIn: Linkedin,
  X: Twitter,
  YouTube: Youtube,
};

const linkClass =
  "text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground focus-visible:outline-hidden focus-visible:underline";

function Soon({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-ink-foreground/45">
      {children}
      <span className="rounded-sm border border-ink-foreground/20 px-1.5 py-0.5 text-[0.625rem] font-semibold tracking-wider uppercase">
        Soon
      </span>
    </span>
  );
}

function Column({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <div id={id}>
      <h2 className="font-sans text-xs font-semibold tracking-[0.14em] text-ink-foreground uppercase">
        {title}
      </h2>
      <ul className="mt-4 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2.7fr)]">
          <div className="max-w-sm">
            <Logo inverse />
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/70">
              {company.description}
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label];
                const box =
                  "flex size-10 items-center justify-center rounded-lg border border-ink-foreground/15";
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Wardline on ${label}`}
                        className={`${box} text-ink-foreground/70 transition-colors hover:bg-ink-foreground/10 hover:text-ink-foreground`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        title={`${label} link not set yet`}
                        className={`${box} text-ink-foreground/40`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        <span className="sr-only">{label} (link not set yet)</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <Column title="Company">
              <li>
                <Link to="/about" className={linkClass}>
                  About Wardline
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <Soon>Careers</Soon>
              </li>
            </Column>
            <Column title="Platform">
              <li>
                <Link to="/platform" className={linkClass}>
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/platform" hash="features" className={linkClass}>
                  Features
                </Link>
              </li>
              <li>
                <Link to="/solutions" className={linkClass}>
                  Solutions
                </Link>
              </li>
            </Column>
            <Column title="Resources" id="resources">
              <li>
                <Soon>Documentation</Soon>
              </li>
              <li>
                <Soon>Blog</Soon>
              </li>
            </Column>
            <Column title="Legal">
              <li>
                <Link to="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkClass}>
                  Terms of Service
                </Link>
              </li>
            </Column>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground/55">
          © {new Date().getFullYear()} Wardline. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
