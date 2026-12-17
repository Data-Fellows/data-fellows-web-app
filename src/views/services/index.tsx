import Image from "next/image";
import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

const areas = [
  {
    title: "Software and product development",
    description:
      "Software, integrations and products built around how people work.",
    examples: [
      { name: "HR Platform", href: "/work/hr-platform" },
      { name: "BizPilot AI", href: "/work/bizpilot" },
    ],
  },
  {
    title: "Automation and systems integration",
    description:
      "We connect tools and automate repeated work when it helps solve a clear problem.",
    examples: [
      { name: "HR Platform", href: "/work/hr-platform" },
      { name: "Pi Ampersand", href: "/work/pi-ampersand" },
    ],
  },
  {
    title: "Data engineering and analytics",
    description:
      "Data pipelines and analytics that help teams make better use of their information.",
    examples: [
      { name: "Ontario Infrastructure project", href: "/work/ont-communities" },
      { name: "Xetra ETL Pipeline", href: "/work/xetra-etl-pipeline" },
    ],
  },
  {
    title: "Artificial intelligence and research",
    description:
      "AI tools and research for practical use, from early exploration to working applications.",
    examples: [
      { name: "Pi Ampersand", href: "/work/pi-ampersand" },
      { name: "PidginNuance", href: "/work/pidginnuance" },
    ],
  },
];

const TechnologyPage = () => (
  <LandingPageLayout>
    <PageSeo
      title="Technology Development | Data Fellows"
      description="Explore the software, data engineering, AI and research work documented by Data Fellows and its community."
      path="/services"
    />
    <div className="space-y-20 md:space-y-24 pt-[85px]">
      <section className="df-feature df-sky">
        <div className="df-frame">
          <div>
            <span className="df-label">Technology</span>
            <h1 id="technology-heading">
              From data to <em>working software.</em>
            </h1>
            <p>
              Explore the tools, integrations and research behind our projects.
              For paid work, talk to Data Fellows Studio.
            </p>
            <Link className="df-button" href="/studio">
              Visit Studio <FiArrowUpRight />
            </Link>
          </div>
          {/* Illustration from Unsplash, photo-1581291518633-83b4ebd1d83e */}
          <Image
            src="/images/studio-wireframes.jpg"
            alt="Sketching a mobile app on paper"
            width={1200}
            height={800}
            priority
          />
        </div>
      </section>

      <section
        className="px-4 sm:px-6"
        aria-labelledby="technology-areas-heading"
      >
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl space-y-3">
            <h2
              id="technology-areas-heading"
              className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Areas of work
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Some projects are complete, some are ongoing and some are
              historical or independent work. Check each project page for its
              status and contributors.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {areas.map((area) => (
              <article
                key={area.title}
                className="grid gap-5 py-7 sm:grid-cols-[minmax(0,1fr)_minmax(14rem,0.65fr)] sm:gap-10"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {area.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    {area.description}
                  </p>
                </div>
                <ul className="space-y-2">
                  {area.examples.map((example) => (
                    <li key={example.href}>
                      <Link
                        href={example.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        {example.name}
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="px-4 sm:px-6"
        aria-labelledby="technology-context-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-8 border border-border bg-background px-6 py-8 md:grid-cols-2 lg:px-10">
          <div className="space-y-3">
            <h2
              id="technology-context-heading"
              className="font-display text-xl font-semibold text-foreground"
            >
              Project history
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Project pages show who did the work and what happened. BizPilot AI
              was a past product exploration.
            </p>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Browse all projects
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Work with Data Fellows
            </h2>
            <p className="text-sm leading-6 text-muted-foreground">
              Have a project to discuss? Visit the Studio to learn about our
              work and book a session.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/community"
                className="inline-flex items-center gap-2 border border-foreground px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-foreground hover:text-background"
              >
                Explore the community
              </Link>
              <Link
                href="/partners"
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground"
              >
                Collaboration opportunities
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-foreground"
              >
                Data Fellows Studio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  </LandingPageLayout>
);

export default TechnologyPage;
