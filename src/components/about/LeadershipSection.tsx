import { Globe, Mail } from "lucide-react";

import portrait from "@/assets/founder-portrait.jpeg.asset.json";
import { Reveal, RevealItem } from "@/components/site/Reveal";
import { Eyebrow, Section } from "@/components/site/Section";
import { SocialLinks } from "@/components/site/SocialLinks";
import { contactDetails, founder } from "@/content/site";

const textLink =
  "inline-flex items-center gap-2.5 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-primary-dark hover:underline";

export function LeadershipSection() {
  return (
    <Section id="leadership" className="border-t border-border">
      <Reveal
        stagger
        className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20"
      >
        <RevealItem className="mx-auto w-full max-w-sm md:max-w-none">
          <figure className="relative">
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-2/5 w-2/5 rounded-[1.25rem] bg-aqua/35"
            />
            <img
              src={portrait.url}
              alt="Portrait of Wardline's Doctor and Chief Executive Officer in a white coat with a stethoscope"
              width={1086}
              height={1448}
              loading="lazy"
              className="relative aspect-[3/4] w-full rounded-[1.25rem] border border-border bg-surface object-cover shadow-card"
            />
          </figure>
        </RevealItem>

        <div>
          <RevealItem>
            <Eyebrow className="mb-4">Leadership</Eyebrow>
            <h2 className="text-3xl leading-[1.12] font-bold text-balance sm:text-4xl lg:text-[2.75rem]">
              {founder.name}
            </h2>
            <p className="mt-3 font-display text-lg font-semibold text-primary-dark">
              {founder.designation}
            </p>
            {founder.namePending ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Name placeholder, to be replaced with the official name.
              </p>
            ) : null}
          </RevealItem>

          <RevealItem className="mt-8 flex max-w-xl flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
            {founder.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </RevealItem>

          <RevealItem className="mt-10 border-t border-border pt-8">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-foreground uppercase">
              Wardline online
            </h3>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              <a
                href={contactDetails.website.href}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                <Globe className="size-4 text-primary-dark" aria-hidden="true" />
                {contactDetails.website.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:${contactDetails.email}`} className={textLink}>
                <Mail className="size-4 text-primary-dark" aria-hidden="true" />
                <span className="break-all">{contactDetails.email}</span>
              </a>
            </div>
            <SocialLinks className="mt-5" />
          </RevealItem>
        </div>
      </Reveal>
    </Section>
  );
}
