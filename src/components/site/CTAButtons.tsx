import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The site's two standard calls to action. `lead` picks which one is primary. */
export function CTAButtons({
  lead = "platform",
  inverse = false,
  className,
}: {
  lead?: "platform" | "demo";
  inverse?: boolean;
  className?: string | undefined;
}) {
  const primary = inverse ? "inverse" : "default";
  const secondary = inverse ? "outline-inverse" : "outline";
  const platform = (
    <Button asChild size="lg" variant={lead === "platform" ? primary : secondary} key="platform">
      <Link to="/platform" className="group/cta">
        Explore Platform
        {lead === "platform" ? (
          <ArrowRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
          />
        ) : null}
      </Link>
    </Button>
  );
  const demo = (
    <Button asChild size="lg" variant={lead === "demo" ? primary : secondary} key="demo">
      <Link to="/contact" className="group/cta">
        Book a Demo
        {lead === "demo" ? (
          <ArrowRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/cta:translate-x-0.5 motion-reduce:transition-none"
          />
        ) : null}
      </Link>
    </Button>
  );
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      {lead === "platform" ? [platform, demo] : [demo, platform]}
    </div>
  );
}
