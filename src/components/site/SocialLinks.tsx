import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { socialLinks, type SocialLabel } from "@/content/site";
import { cn } from "@/lib/utils";

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const icons: Record<SocialLabel, ComponentType<SVGProps<SVGSVGElement>>> = {
  LinkedIn: Linkedin,
  Instagram,
  YouTube: Youtube,
  X: XIcon,
  Facebook,
};

const tones = {
  light:
    "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary-dark focus-visible:ring-ring",
  ink: "border-ink-foreground/15 text-ink-foreground/70 hover:bg-ink-foreground/10 hover:text-ink-foreground focus-visible:ring-ink-foreground/60",
};

/** Wardline's official social profiles as icon links; the one place they are rendered. */
export function SocialLinks({
  tone = "light",
  className,
}: {
  tone?: keyof typeof tones;
  className?: string | undefined;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Wardline on social media">
      {socialLinks.map(({ label, href }) => {
        const Icon = icons[label];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Wardline on ${label} (opens in a new tab)`}
              className={cn(
                "flex size-11 items-center justify-center rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-hidden",
                tones[tone],
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
