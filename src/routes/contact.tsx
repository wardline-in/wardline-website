import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail } from "lucide-react";

import { DemoRequestForm } from "@/components/contact/DemoRequestForm";
import { Render3D } from "@/components/site/Render3D";
import { Container, Eyebrow } from "@/components/site/Section";
import { SocialLinks } from "@/components/site/SocialLinks";
import { lastUpdated } from "@/content/last-updated";
import { contactDetails } from "@/content/site";
import { visuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true, lastmod: lastUpdated.contact },
  component: ContactPage,
  head: () =>
    pageHead({
      title: "Book a Hospital Software Demo | Wardline",
      description:
        "Request a demo of Wardline HMS for your hospital or healthcare group. We focus it on the workflows your teams use, or you can reach us by email.",
      path: "/contact",
      updated: lastUpdated.contact,
      image: "/og/contact.jpg",
      type: "ContactPage",
      breadcrumb: "Contact",
    }),
});

const expectations = [
  {
    visual: visuals.aboutClinic,
    title: "Tell us about your organization",
    body: "Share who you are and what kind of healthcare organization you run.",
  },
  {
    visual: visuals.featDepartments,
    title: "See the areas that matter to you",
    body: "A demo focuses on the parts of the platform most relevant to your teams.",
  },
  {
    visual: visuals.faqAsk,
    title: "Ask your questions",
    body: "Bring the operational problems you most want to solve.",
  },
];

function ContactPage() {
  return (
    <section className="bg-surface pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Eyebrow className="mb-5">Contact</Eyebrow>
            <h1 className="type-title">Book a demo of Wardline.</h1>
            <p className="type-lead mt-6 text-muted-foreground">
              Discover how Wardline can help bring your healthcare workflows together. Fill in the
              form and tell us a little about your organization.
            </p>
            <ul className="mt-10 flex flex-col gap-6 border-t border-border pt-8">
              {expectations.map(({ visual, title, body }) => (
                <li key={title} className="flex gap-4">
                  <Render3D visual={visual} sizes="48px" decorative className="w-12 shrink-0" />
                  <div>
                    <h2 className="type-label">{title}</h2>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-border pt-8">
              <h2 className="type-label">Reach Wardline directly</h2>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="inline-flex items-center gap-3 text-foreground underline-offset-4 transition-colors hover:text-primary-dark hover:underline"
                  >
                    <Mail className="size-4 shrink-0 text-primary-dark" aria-hidden="true" />
                    <span>{contactDetails.emailLabel}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contactDetails.website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-foreground underline-offset-4 transition-colors hover:text-primary-dark hover:underline"
                  >
                    <Globe className="size-4 shrink-0 text-primary-dark" aria-hidden="true" />
                    {contactDetails.website.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
              <SocialLinks className="mt-5" />
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <DemoRequestForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
