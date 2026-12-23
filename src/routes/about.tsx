import { createFileRoute } from "@tanstack/react-router";

import { LeadershipSection } from "@/components/about/LeadershipSection";
import { PurposeSection } from "@/components/about/PurposeSection";
import { ValuesSection } from "@/components/about/ValuesSection";
import { WorkSection } from "@/components/about/WorkSection";
import { FinalCTA } from "@/components/site/FinalCTA";
import { PageHero } from "@/components/site/PageHero";
import { Render3D } from "@/components/site/Render3D";
import { lastUpdated } from "@/content/last-updated";
import { visuals } from "@/content/visuals";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true, lastmod: lastUpdated.about },
  component: AboutPage,
  head: () =>
    pageHead({
      title: "About Wardline: Hospital Software Company",
      description:
        "Who builds Wardline and why: a healthcare software company focused on simpler hospital operations, led by a doctor.",
      path: "/about",
      updated: lastUpdated.about,
      image: "/og/about.jpg",
      type: "AboutPage",
      breadcrumb: "About",
    }),
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Wardline"
        title="A healthcare technology company focused on simpler operations."
        lead="Wardline builds connected software for hospitals and healthcare organizations. We believe the work behind patient care runs better when the systems supporting it work together."
        visual={
          <Render3D
            visual={visuals.aboutClinic}
            sizes="320px"
            decorative
            stage
            className="mx-auto hidden w-80 lg:block"
          />
        }
      />

      <LeadershipSection />
      <WorkSection />
      <PurposeSection />
      <ValuesSection />

      <FinalCTA />
    </>
  );
}
