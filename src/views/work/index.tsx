import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";

import { ProjectRows, projects } from "@/views/shared/project-index";
import Image from "next/image";
import { products } from "@/constants/products";
import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiSearch } from "react-icons/fi";

const filters = ["All", "Software", "Data", "AI"] as const;

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const items = projects.filter(
    (p) =>
      (filter === "All" || p.capabilities.some((c) => c.includes(filter))) &&
      [
        p.name,
        p.headline,
        p.projectOrigin,
        p.projectStatus,
        ...p.technologies,
        ...p.contributors.map((c) => c.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <LandingPageLayout>
      <PageSeo
        title="Work | Data Fellows"
        description="Explore software, data and AI projects from Data Fellows, community collaborations and independent contributors."
        path="/work"
      />
      <div className="pt-[85px] space-y-16">
        <section className="df-lead df-ink df-work-intro">
          <div className="df-frame">
            <div>
              <span className="df-label">Project index</span>
              <h1 id="work-hero-heading">
                What Fellows <em>built.</em>
              </h1>
            </div>
            <div>
              <p>
                Explore software, data pipelines and applied research by
                individual contributors, alongside earlier Data Fellows
                products.{" "}
              </p>
              <Link className="df-link" href="#past-projects">
                Browse past projects <FiArrowRight />
              </Link>
            </div>
          </div>
        </section>
        <section className="df-frame">
          <div className="flex flex-wrap gap-6 justify-between items-center mb-7">
            <h2 id="work-list-heading">Contributor projects</h2>
            <div
              className="df-filters"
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
          <label className="df-search">
            <FiSearch aria-hidden="true" />
            <input
              type="search"
              aria-label="Search contributor projects"
              placeholder="Find a project, contributor or technology"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <p aria-live="polite" className="sr-only">
            {items.length} projects
          </p>
          <div id="work-individual-heading">
            <ProjectRows items={items} />
            {!items.length && (
              <div className="py-8 text-muted-foreground">
                No matching projects.{" "}
                <button
                  className="underline cursor-pointer"
                  onClick={() => {
                    setQuery("");
                    setFilter("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
          <Link href="/people" className="df-link">
            Meet our contributors <FiArrowRight />
          </Link>
        </section>
        <section
          className="df-frame"
          id="past-projects"
          aria-labelledby="past-heading"
        >
          <h2 id="past-heading">Past projects</h2>
          <p className="mt-4 mb-8 text-muted-foreground">
            These two Data Fellows projects have ended. Explore the original
            screens and how each product worked.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {products.map(({ key, name, slides }) => (
              <Link key={key} href={"/work/" + key} className="group">
                <div className="relative aspect-[16/10] bg-[#eaf3fa] border border-border">
                  <Image
                    src={slides[0].image}
                    alt={slides[0].title}
                    fill
                    sizes="(max-width:767px) 90vw,540px"
                    className="object-contain p-4"
                  />
                </div>
                <h3 className="font-display font-semibold flex items-center justify-between mt-5 group-hover:underline">
                  {name}
                  <FiArrowRight aria-hidden="true" />
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {key === "bizpilot"
                    ? "Data professionals could find project work and businesses could review applicants."
                    : "Ecommerce founders could review stock, orders and suggested changes before deciding what to do."}
                </p>
              </Link>
            ))}
          </div>
        </section>
        <section className="df-lead df-sky">
          <div className="df-frame">
            <div>
              <span className="df-label" id="work-other-heading">
                Community contributions
              </span>
              <h2 id="work-cta-heading" className="mt-4">
                Who did the work?
              </h2>
            </div>
            <div>
              <p>
                Contributors share independent projects, open-source work and
                research under their own names. These examples do not imply a
                client relationship with Data Fellows. We only share
                collaborations when the relationship and permission to publish
                are clear.
              </p>
              <div className="flex flex-wrap gap-x-6">
                <Link className="df-link" href="/community">
                  Community →
                </Link>
                <Link className="df-link" href="/impact-report">
                  Program outcomes →
                </Link>
                <Link className="df-link" href="/studio">
                  Paid work →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
}
