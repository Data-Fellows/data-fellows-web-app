import WhoWeAre from "@/views/home/sections/who-we-are";
import MetricBand from "@/components/custom/metric-band";
import PageSeo from "@/components/seo/page-seo";
import { extendedStats, impactStats, site } from "@/constants/site";
import LandingPageLayout from "@/layouts/landing-page";
import Link from "next/link";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";

const timeline = [
  {
    year: "2022",
    title: "Data Fellows begins",
    description:
      "Data Fellows starts as a group where people can ask questions and put new data skills to work.",
  },
  {
    year: "2023–2024",
    title: "Training partnerships take shape",
    description:
      "Members study with DataCamp, Zummit Africa and Vatebra Academy, with help from peers and mentors.",
  },
  {
    year: "2025",
    title: "Scholarships and pilots scale",
    description:
      "Data Fellows awards DataCamp scholarships and begins more pilot projects with its network.",
  },
  {
    year: "2026",
    title: "Four years, measured",
    description:
      "Members take part in the Claude 101 Challenge. Data Fellows publishes its first four-year Impact Report.",
  },
] as const;

const ImpactPage = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="Impact | Data Fellows"
        description="Four years of Data Fellows in numbers: members, countries, ecosystem projects & business engagements, scholarships and what the community told us in the 2026 survey."
        path="/impact"
      />
      <div className="space-y-20 md:space-y-24 pt-[85px]">
        <section
          className="df-lead df-ink df-impact"
          aria-labelledby="impact-hero-heading"
        >
          <div className="df-frame">
            <div>
              <span className="df-label">Impact report · 2022–2026</span>
              <h1 id="impact-hero-heading">
                Four years of <em>learning together.</em>
              </h1>
            </div>
            <div>
              <p>
                DataCamp scholarships gave learners access to courses and
                certifications. Community calls and peer groups helped them keep
                studying.
              </p>
              <a
                className="df-button"
                href={site.impactReportUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                2026 Impact Report <FiDownload />
              </a>
              <Link className="df-link" href="/activities">
                Join a program →
              </Link>
            </div>
          </div>
        </section>

        <section className="df-frame" aria-labelledby="impact-glance-heading">
          <div className="mx-auto max-w-6xl space-y-4">
            <h2
              id="impact-glance-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Participation and scholarship awards
            </h2>
            <MetricBand metrics={impactStats} className="mt-8" />
            <div className="df-awards">
              <div>
                <span className="df-label">DataCamp scholarships</span>
                <h3 className="font-display font-semibold">
                  Who gained access?
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Each scholarship gave a member access to DataCamp’s course and
                  certification library. The chart shows the minimum number of
                  awards reported each year.
                </p>
              </div>
              <dl aria-label="Scholarship awards by year">
                {[
                  { year: 2025, awards: 900 },
                  { year: 2026, awards: 600 },
                ].map(({ year, awards }) => (
                  <div key={year}>
                    <dt>{year}</dt>
                    <dd>
                      <span
                        aria-hidden="true"
                        style={{ width: (100 * awards) / 900 + "%" }}
                      />
                      {awards}+
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="max-w-3xl text-sm text-muted-foreground">
              The 40+ figure combines ecosystem projects and business
              engagements. These categories may overlap. Scholarship totals
              count awards, not course completions.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {extendedStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-border bg-muted/40 p-6"
                >
                  <div className="font-display text-2xl font-semibold text-foreground">
                    {stat.value}
                  </div>
                  <p className="mt-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WhoWeAre />
        <section aria-labelledby="impact-timeline-heading">
          <div className="df-frame df-timeline">
            <h2
              id="impact-timeline-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              How we got here.
            </h2>
            <ol className="divide-y divide-border">
              {timeline.map((item) => (
                <li key={item.year} className="py-5 first:pt-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="df-frame" aria-labelledby="impact-survey-heading">
          <div className="mx-auto max-w-6xl border border-border bg-muted/40 px-6 py-12 lg:px-12">
            <h2
              id="impact-survey-heading"
              className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              What members told us.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted-foreground">
              In the 2026 community survey, members asked for more job
              opportunities, peer study groups, live events, stronger discipline
              groups, physical meetups and more follow-up with past cohorts. The
              roadmap follows this feedback.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10" id="impact-cta-heading">
            <Link href="/impact-report" className="df-link">
              About the report →
            </Link>
            <Link href="/partners" className="df-link">
              Partner with us <FiArrowUpRight />
            </Link>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default ImpactPage;
