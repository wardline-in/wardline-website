import { createFileRoute } from "@tanstack/react-router";
import { Building2, Globe, LayoutDashboard, Mail, MessagesSquare } from "lucide-react";

import { DemoRequestForm } from "@/components/contact/DemoRequestForm";
import { Container, Eyebrow } from "@/components/site/Section";
import { SocialLinks } from "@/components/site/SocialLinks";
import { contactDetails } from "@/content/site";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      title: "Book a Demo — Wardline",
      description:
        "Request a demo of the Wardline healthcare platform for your hospital, clinic, or healthcare group.",
      path: "/contact",
    }),
});

const expectations = [
  {
    icon: Building2,
    title: "Tell us about your organization",
    body: "Share who you are and what kind of healthcare organization you run.",
  },
  {
    icon: LayoutDashboard,
    title: "See the areas that matter to you",
    body: "A demo focuses on the parts of the platform most relevant to your teams.",
  },
  {
    icon: MessagesSquare,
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
            <h1 className="text-4xl leading-[1.08] font-extrabold text-balance sm:text-5xl">
              Book a demo of Wardline.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Discover how Wardline can help bring your healthcare workflows together. Fill in the
              form and tell us a little about your organization.
            </p>
            <ul className="mt-10 flex flex-col gap-6 border-t border-border pt-8">
              {expectations.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary-dark">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-bold">{title}</h2>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-border pt-8">
              <h2 className="font-display text-base font-bold">Reach Wardline directly</h2>
              <ul className="mt-4 flex flex-col gap-3">
                <li>
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="inline-flex items-center gap-3 text-foreground underline-offset-4 transition-colors hover:text-primary-dark hover:underline"
                  >
                    <Mail className="size-4 shrink-0 text-primary-dark" aria-hidden="true" />
                    <span className="break-all">{contactDetails.email}</span>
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
          <DemoRequestForm />
        </div>
      </Container>
    </section>
  );
}
