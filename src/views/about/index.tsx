import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import Image from "next/image";
import Link from "next/link";
import TeamSection from "./sections/team";

const values = [
  [
    "Community",
    "Members organize conversations and help peers get started.",
    "/community",
  ],
  [
    "Learning",
    "Training partners helped members access courses and certifications.",
    "/activities",
  ],
  [
    "Building",
    "Engineers and researchers share their own projects alongside Data Fellows product experiments.",
    "/work",
  ],
  [
    "Collaboration",
    "Training providers, community groups and startup programs play different roles.",
    "/partners",
  ],
  [
    "Impact",
    "The four-year report records scholarship awards and what members asked for next.",
    "/impact",
  ],
  [
    "Studio",
    "Our commercial team works with clients on scoped software and automation projects.",
    "/studio",
  ],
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
        <section id="about" className="df-feature df-sky">
          <div className="df-frame">
            <div>
              <span className="df-label">Our story · August 2022</span>
              <h1 id="about-heading">
                How Data Fellows <em>began.</em>
              </h1>
              <p>
                Tobi Oladimeji started Data Fellows in August 2022 so people
                learning data could ask questions and work through problems
                together. Members went on to lead study groups, organize
                technical sessions and build projects of their own.
              </p>
              <Link href="#team-heading" className="df-button">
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
              <figcaption>Community members · 2026 Impact Report</figcaption>
            </figure>
          </div>
        </section>

        <TeamSection />
        <section className="df-frame" aria-labelledby="values-heading">
          <div className="mx-auto max-w-6xl bg-background">
            <div className="space-y-6">
              <h2
                id="values-heading"
                className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                How we work together
              </h2>
              <div className="grid gap-x-10 md:grid-cols-2">
                {values.map(([title, description, href]) => (
                  <div
                    key={title}
                    className="border border-border bg-muted/40 px-5 py-5 text-sm text-muted-foreground"
                  >
                    <p className="font-display text-base font-semibold text-foreground">
                      <Link
                        href={href}
                        className="text-brand-blue-label hover:underline"
                      >
                        {title} →
                      </Link>
                    </p>
                    <p className="mt-2">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default AboutUs;
