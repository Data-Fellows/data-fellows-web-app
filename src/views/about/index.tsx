import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import Image from "next/image";
import Link from "next/link";
import TeamSection from "./sections/team";

const values = [
  {
    title: "Community",
    description:
      "People with different skills meet, share what they know and support one another.",
  },
  {
    title: "Learning",
    description:
      "Scholarships, mentorship, workshops and peer support help members keep learning.",
  },
  {
    title: "Building",
    description:
      "Members and contributors work on software, data systems, AI applications, research and products.",
  },
  {
    title: "Collaboration",
    description:
      "We connect people and organizations around shared interests, projects and research.",
  },
  {
    title: "Impact",
    description:
      "We help more people learn technology, grow their careers and contribute to the field.",
  },
];

const AboutUs = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="About | Data Fellows"
        description="Learn how Data Fellows grew from a data learning community into a global community building across data, AI and software."
        path="/about"
      />
      <div className="space-y-20 pt-[85px] md:space-y-24">
        <section id="about" className="df-feature df-ink">
          <div className="df-frame">
            <div>
              <span className="df-label">Our story · August 2022</span>
              <h1 id="about-heading">
                It started with <em>learning data.</em>
              </h1>
              <p>
                Data Fellows began as a place to study together. Today, members
                across 33+ countries share technical skills, mentor peers and
                build software, data systems and AI projects.
              </p>
              <Link href="/people" className="df-button">
                Meet the people →
              </Link>
              <Link href="/approach" className="df-link">
                Our approach →
              </Link>
            </div>
            <figure className="df-portrait">
              <Image
                src="/images/community/report-meeting.jpg"
                width={810}
                height={1080}
                alt="Three people wearing event badges, from the Data Fellows impact report"
                priority
              />
              <figcaption>
                From the Data Fellows archives · 2026 Impact Report
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="px-4" aria-labelledby="values-heading">
          <div className="mx-auto max-w-6xl border border-border bg-background px-6 py-10">
            <div className="space-y-6">
              <h2
                id="values-heading"
                className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                How we work together
              </h2>
              <div className="grid gap-x-10 md:grid-cols-2">
                {values.map(({ title, description }) => (
                  <div
                    key={title}
                    className="border border-border bg-muted/40 px-5 py-5 text-sm text-muted-foreground"
                  >
                    <p className="font-display text-base font-semibold text-foreground">
                      {title}
                    </p>
                    <p className="mt-2">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <TeamSection />
      </div>
    </LandingPageLayout>
  );
};

export default AboutUs;
