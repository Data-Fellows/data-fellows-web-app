import NewsletterModal from "@/components/custom/newsletter-modal";
import PageSeo from "@/components/seo/page-seo";
import { journeySoFarUrl } from "@/constants/resources";
import { trackEvent } from "@/lib/analytics/track";
import LandingPageLayout from "@/layouts/landing-page";
import {
  EDITORIAL_TRACKS,
  type EditorialTrack,
  type Resource,
  type ResourceCategory,
} from "@/types/resource";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FiArrowRight,
  FiBookmark,
  FiExternalLink,
  FiHeadphones,
  FiPenTool,
} from "react-icons/fi";

const UNTRACKED_LABEL = "More from the community";

const TRACK_DESCRIPTIONS: Record<
  EditorialTrack | typeof UNTRACKED_LABEL,
  string
> = {
  "Business Insights":
    "Practical analysis of operational problems, business data, reporting, automation and decision-making.",
  "Engineering Notes":
    "Real technical writing from Data Fellows engineers: software design, deployment, integrations and reliability.",
  "Research & Community":
    "Research publications, data-learning resources, community reports and other technical contributions.",
  [UNTRACKED_LABEL]: "Earlier stories, guides and lessons from the community.",
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));

const typeIcon: Record<ResourceCategory, typeof FiPenTool> = {
  Story: FiPenTool,
  Guide: FiBookmark,
  Lesson: FiHeadphones,
};

const filters = ["All", "Story", "Guide", "Lesson"] as const;
const filterLabels: Record<(typeof filters)[number], string> = {
  All: "All",
  Story: "Stories",
  Guide: "Guides",
  Lesson: "Lessons",
};

export type ResourcesPageProps = {
  resources: Resource[];
};

const ResourceCard = ({ item }: { item: Resource }) => {
  const Icon = typeIcon[item.category];
  const attribution = [
    item.author_name,
    item.is_external_article && item.original_publisher
      ? `for ${item.original_publisher}`
      : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className="df-story">
      <div className="flex flex-col items-start gap-3">
        <span className="flex items-center gap-2 font-mono text-xs uppercase text-brand-blue-label">
          <Icon />
          {item.category}
          {item.featured ? " · Featured" : ""}
        </span>
        {item.image_url && (
          // eslint-disable-next-line @next/next/no-img-element -- published resources may link to remote photos
          <img
            src={item.image_url}
            className="w-24 aspect-square object-cover object-top"
            alt=""
          />
        )}
      </div>
      <div className="space-y-2">
        {item.published_date ? (
          <p className="font-mono text-xs text-muted-foreground">
            {formatDate(item.published_date)}
          </p>
        ) : null}
        <h3 className="font-display text-lg font-semibold text-foreground">
          {item.title}
        </h3>
        {item.description ? (
          <p className="text-sm text-muted-foreground">{item.description}</p>
        ) : null}
        {attribution ? (
          <p className="text-xs text-muted-foreground">
            By{" "}
            {item.author_people_slug ? (
              <Link
                href={`/people#${item.author_people_slug}`}
                className="underline hover:text-foreground"
              >
                {attribution}
              </Link>
            ) : (
              attribution
            )}
            {item.topic ? ` · ${item.topic}` : ""}
          </p>
        ) : null}
      </div>
      <Link
        href={item.href}
        target={item.href.startsWith("http") ? "_blank" : undefined}
        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
        onClick={() =>
          trackEvent("insights_article_click", {
            title: item.title,
            category: item.category,
            track: item.editorial_track ?? "untracked",
          })
        }
        className="df-story-link inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-label"
        aria-label={`Read ${item.title}`}
      >
        Read{" "}
        {item.is_external_article
          ? `on ${item.original_publisher || "the original site"}`
          : "article"}
        <FiExternalLink className="h-4 w-4" />
      </Link>
    </article>
  );
};

const ResourcesPage = ({ resources }: ResourcesPageProps) => {
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");

  const [search, setSearch] = useState("");
  const visibleResources = useMemo(
    () =>
      resources.filter(
        (item) =>
          (activeFilter === "All" || item.category === activeFilter) &&
          [
            item.title,
            item.author_name,
            item.description,
            item.topic,
            item.original_publisher,
          ]
            .join(" ")
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [resources, activeFilter, search],
  );
  const trackSections = useMemo(() => {
    const allTracks: (EditorialTrack | typeof UNTRACKED_LABEL)[] = [
      ...EDITORIAL_TRACKS,
      UNTRACKED_LABEL,
    ];
    const groups = allTracks.map((track) => ({
      track,
      items: visibleResources.filter((item) =>
        track === UNTRACKED_LABEL
          ? !item.editorial_track
          : item.editorial_track === track,
      ),
    }));
    return groups.filter((group) => group.items.length > 0);
  }, [visibleResources]);

  return (
    <LandingPageLayout>
      <PageSeo
        title="Resources | Data Fellows"
        description="Guides, lessons, and story spotlights from the Data Fellows community: practical resources for learning data and AI skills."
        path="/resources"
      />
      <div className="df-insights space-y-16 pt-[85px]">
        <section
          className="df-frame df-journal"
          aria-labelledby="resources-hero-heading"
        >
          <span className="df-label">Insights</span>
          <h1 id="resources-hero-heading">
            Notes from the <em>community.</em>
          </h1>
          <p>
            Project write-ups, practical guides and stories from people working
            in data and software.
          </p>
          <div className="flex gap-x-6 flex-wrap">
            <a className="df-link" href="#browse-heading">
              Writing ↓
            </a>
            <a className="df-link" href="#podcast-heading">
              Audio stories ↓
            </a>
            <a className="df-link" href="#newsletter-heading">
              Newsletter ↓
            </a>
          </div>
        </section>
        <section className="df-frame" aria-labelledby="browse-heading">
          <div className="mx-auto max-w-6xl space-y-8">
            <div className="df-reading-tools">
              <h2 id="browse-heading" className="sr-only">
                Published writing
              </h2>{" "}
              <div
                className="df-filters"
                role="group"
                aria-label="Filter resources by type"
              >
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={activeFilter === filter}
                    className={`border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                      activeFilter === filter
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:border-foreground/40"
                    }`}
                  >
                    {filterLabels[filter]}
                  </button>
                ))}
              </div>
              <label className="block">
                <span className="sr-only">Search published writing</span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search articles, authors and topics"
                  className="w-full border border-border bg-background px-4 py-4"
                />
              </label>
            </div>
            <p role="status" className="sr-only">
              {visibleResources.length} results
            </p>
            {trackSections.length > 0 ? (
              <div className="space-y-12">
                {trackSections.map(({ track, items }) => (
                  <div key={track} className="df-track">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {track}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {TRACK_DESCRIPTIONS[track]}
                      </p>
                    </div>
                    <div className="divide-y divide-border">
                      {items.map((item) => (
                        <ResourceCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="border border-border bg-muted/40 px-6 py-10 text-center text-sm text-muted-foreground">
                {resources.length === 0
                  ? "The article feed is unavailable. See the engineering notes and recorded conversations below."
                  : "No matching articles. Try another search or format."}
              </p>
            )}
          </div>
        </section>
        <section className="df-frame">
          <span className="df-label">Further reading</span>
          <Link
            id="impact-report-heading"
            href="/impact-report"
            className="df-row"
          >
            <strong>2026 Impact Report</strong>
            <span>Member surveys, programs and scholarship awards.</span>
            <FiArrowRight />
          </Link>
          <Link className="df-row" href="/work/ont-communities">
            <strong>Mapping Ontario infrastructure projects</strong>
            <span>
              How a data pipeline handles missing budgets and approximate dates.
            </span>
            <FiArrowRight />
          </Link>
          <Link className="df-row" href="/work/pidginnuance">
            <strong>Understanding Nigerian Pidgin</strong>
            <span>Research on detecting sentiment and emotion in text.</span>
            <FiArrowRight />
          </Link>
        </section>
        <section className="px-4 sm:px-6" aria-labelledby="newsletter-heading">
          <div className="mx-auto max-w-6xl border border-border bg-muted/40 px-6 py-12 lg:flex lg:items-center lg:gap-12">
            <div className="space-y-4 lg:w-1/2">
              <span className="font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Newsletter
              </span>
              <h2
                id="newsletter-heading"
                className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Keep up with the community.
              </h2>
              <p className="text-sm text-muted-foreground">
                Get the fortnightly digest of community news, project
                experiments and practical templates.
              </p>
              <p className="text-xs text-muted-foreground">
                Share the notes with your team or try a template on your next
                project.
              </p>
            </div>
            <div className="mt-8 w-full lg:mt-0 lg:w-1/2">
              <button
                type="button"
                onClick={() => setIsNewsletterOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 border border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                Subscribe to the newsletter
                <FiArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6" aria-labelledby="podcast-heading">
          <div className="mx-auto max-w-6xl border border-border bg-background px-6 py-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-3">
                <h2
                  id="podcast-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
                >
                  Journey So Far
                </h2>
                <p className="text-sm text-muted-foreground">
                  In this monthly audio series, Fellows share what they are
                  building, the setbacks they faced, and how the community
                  helped them move forward.
                </p>
              </div>
              <Link
                href={journeySoFarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-foreground px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground hover:text-background"
              >
                Listen to the latest episode
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
      <NewsletterModal
        isOpen={isNewsletterOpen}
        onClose={() => setIsNewsletterOpen(false)}
      />
    </LandingPageLayout>
  );
};

export default ResourcesPage;
