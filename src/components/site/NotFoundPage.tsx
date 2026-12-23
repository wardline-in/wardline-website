import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { notFoundPage } from "@/content/site";

import { Container, Eyebrow } from "./Section";
import { TextReveal } from "./TextReveal";

/** Shown for any URL without a route. The root route renders it inside the shared header and footer. */
export function NotFoundPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden="true" className="hero-grid absolute inset-x-0 top-0 -z-10 h-[40rem]" />
      <Container>
        <div className="max-w-3xl">
          <Eyebrow className="mb-5">{notFoundPage.eyebrow}</Eyebrow>
          <h1 className="type-title">
            <TextReveal text={notFoundPage.title} />
          </h1>
          <p className="type-lead animate-rise-in mt-6 max-w-2xl text-muted-foreground">
            {notFoundPage.lead}
          </p>
          <p className="animate-rise-in mt-5 text-sm text-muted-foreground">
            Requested address:{" "}
            <code className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs break-all text-foreground">
              {pathname}
            </code>
          </p>
          <div className="animate-rise-in mt-9 flex flex-col gap-3 [animation-delay:120ms] sm:flex-row">
            <Button asChild size="lg">
              <Link to="/" className="group/cta">
                <ArrowLeft
                  aria-hidden="true"
                  className="transition-transform duration-(--dur-micro) group-hover/cta:-translate-x-0.5 motion-reduce:transition-none"
                />
                Back to home
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>

        <nav aria-labelledby="not-found-links" className="mt-16 sm:mt-20">
          <h2 id="not-found-links" className="type-label text-muted-foreground">
            {notFoundPage.linksHeading}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {notFoundPage.links.map(({ to, title, body, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-[transform,border-color] duration-(--dur-standard) ease-(--ease-out) hover:-translate-y-1 hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary-dark">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="type-card mt-5 flex items-center gap-1.5">
                    {title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform duration-(--dur-micro) group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-2 text-sm text-muted-foreground">{body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
