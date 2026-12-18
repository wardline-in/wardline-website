import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { company, contactDetails } from "@/content/site";

import { Logo } from "./Logo";
import { Container } from "./Section";
import { SocialLinks } from "./SocialLinks";

const linkClass =
  "text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground focus-visible:outline-hidden focus-visible:underline";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="type-eyebrow text-ink-foreground">{title}</h2>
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
            <ul className="mt-6 flex flex-col gap-2">
              <li>
                <a href={`mailto:${contactDetails.email}`} className={linkClass}>
                  {contactDetails.emailLabel}
                </a>
              </li>
              <li>
                <a
                  href={contactDetails.website.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {contactDetails.website.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <SocialLinks tone="ink" className="mt-6" />
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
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
                <Link to="/demo" className={linkClass}>
                  Bed demo
                </Link>
              </li>
              <li>
                <Link to="/solutions" className={linkClass}>
                  Solutions
                </Link>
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
