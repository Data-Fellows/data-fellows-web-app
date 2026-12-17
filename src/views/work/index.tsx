import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import { Artifact } from "@/views/shared/opening";
import { ProjectRows, projects } from "@/views/shared/project-index";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

const filters = ["All", "Software", "Data", "AI"] as const;

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const items = projects.filter(
    (p) => filter === "All" || p.capabilities.some((c) => c.includes(filter)),
  );
  return (
    <LandingPageLayout>
      <PageSeo
        title="Work | Data Fellows"
        description="Explore software, data and AI projects from Data Fellows, community collaborations and independent contributors."
        path="/work"
      />
      <div className="pt-[85px] space-y-16">
        <section className="df-feature df-ink">
          <div className="df-frame">
            <div>
              <span className="df-label">
                Projects · Past product exploration
              </span>
              <h1 id="work-hero-heading">
                Inside <em>BizPilot AI.</em>
              </h1>
              <p>
                How could a business find a data professional for one specific
                problem? Data Fellows explored both sides of that match, from
                posting a project to comparing applications.
              </p>
              <Link className="df-link" href="/work/bizpilot">
                Read the project story <FiArrowRight />
              </Link>
            </div>
            <Artifact />
          </div>
        </section>
        <section className="df-frame">
          <div className="flex flex-wrap gap-6 justify-between items-center mb-7">
            <h2 id="work-list-heading">Contributor projects</h2>
            <div
              className="flex gap-1 flex-wrap"
              role="group"
              aria-label="Filter by capability"
            >
              {filters.map((option) => (
                <button
                  className="px-4 py-3 font-mono text-sm border border-border cursor-pointer aria-pressed:bg-foreground aria-pressed:text-background hover:border-foreground"
                  key={option}
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="sr-only">
            {items.length} projects
          </p>
          <ProjectRows items={items} />
          <Link href="/people" className="df-link">
            Meet our contributors <FiArrowRight />
          </Link>
        </section>
        <section className="df-lead df-sky">
          <div className="df-frame">
            <h2>Take part in the work.</h2>
            <div>
              <p>
                Meet peers in the community or bring a paid project to the
                Studio.
              </p>
              <div className="flex gap-x-6 flex-wrap">
                <Link className="df-link" href="/community">
                  Community →
                </Link>
                <Link className="df-link" href="/studio">
                  Studio →
                </Link>
                <Link href="/impact-report" className="df-link">
                  Impact report →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
}
