import Opening from "@/views/shared/opening";
import PageSeo from "@/components/seo/page-seo";

import LandingPageLayout from "@/layouts/landing-page";
import StudioCredibility from "@/views/home/sections/studio-credibility";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const areas = [
  {
    title: "Software and product development",
    text: "Web applications and internal tools designed around the needs of the people who use them.",
    href: "/work/hr-platform",
    label: "See software work",
  },
  {
    title: "Data systems and analytics",
    text: "Data pipelines and models that make complex information easier to explore and use.",
    href: "/work/ont-communities",
    label: "See data work",
  },
  {
    title: "AI, automation and integration",
    text: "AI features, workflow automation and system integrations built for practical day-to-day use.",
    href: "/work",
    label: "Explore related projects",
  },
];

const StudioPage = () => (
  <LandingPageLayout>
    <PageSeo
      title="Data Fellows Studio | Software and Automation"
      description="Data Fellows Studio helps founder-led B2B companies and consultancies build a first version or fix a manual workflow with software, data and automation."
      path="/studio"
    />
    <div className="space-y-20 md:space-y-24">
      <Opening studio />

      <StudioCredibility />

      <section className="px-4 sm:px-6" aria-labelledby="studio-areas-heading">
        <div className="mx-auto max-w-6xl space-y-9">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
              What we work on
            </p>
            <h2
              id="studio-areas-heading"
              className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Examples of related work
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              These examples show the team’s technical experience. The project
              pages explain who built each system and in what capacity.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {areas.map((area) => (
              <article
                key={area.title}
                className="grid gap-4 py-6 sm:grid-cols-[minmax(12rem,0.6fr)_1fr_auto] sm:items-center sm:gap-8"
              >
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {area.title}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {area.text}
                </p>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  {area.label}
                  <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="df-lead df-sky">
        <div className="df-frame">
          <h2 id="studio-community-heading">Before work begins</h2>
          <div>
            <p>
              We choose the team for your project and agree on roles,
              compensation, scope and deliverables before work begins.
            </p>
            <Link href="/contact" className="df-link">
              Contact the Studio <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  </LandingPageLayout>
);

export default StudioPage;
