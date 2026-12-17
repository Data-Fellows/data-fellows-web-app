import PageSeo from "@/components/seo/page-seo";
import { partnerCategories } from "@/constants/partners";
import LandingPageLayout from "@/layouts/landing-page";
import { FiArrowUpRight, FiGlobe, FiHeart, FiLayers } from "react-icons/fi";
import { PartnerLogoCarousel } from "../shared/partner-logo-carousel";

// Matches partnerCategories' order in src/constants/partners.ts
// (Training & Education, Accelerator & Startup, Community Allies).
const categoryIcons = [FiLayers, FiGlobe, FiHeart];

const PartnersPage = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="Partners | Data Fellows"
        description="Training academies, startup programs, and community allies that make up the wider network Data Fellows has been part of."
        path="/partners"
      />
      <div className="space-y-20 md:space-y-24 pt-[85px]">
        <section
          className="df-lead df-ink"
          aria-labelledby="partners-hero-heading"
        >
          <div className="df-frame">
            <div>
              <span className="df-label">Partners</span>
              <h1 id="partners-hero-heading">
                Learning <em>in good company.</em>
              </h1>
            </div>
            <div>
              <p>
                Meet the training providers, startup programs and community
                groups behind different parts of our story.
              </p>
              <a className="df-link" href="mailto:partners@datafellowsai.com">
                Discuss a partnership <FiArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="px-4" aria-labelledby="partner-logos-heading">
          <div className="mx-auto max-w-6xl">
            <PartnerLogoCarousel
              title="Our wider network"
              description="Explore the organizations below to see how each connects to Data Fellows."
              className="bg-background"
            />
          </div>
        </section>

        <section className="px-4" aria-labelledby="partner-categories-heading">
          <div className="mx-auto max-w-6xl space-y-10">
            <h2
              id="partner-categories-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Partner network at a glance
            </h2>
            <div className="divide-y divide-border border-y border-border">
              {partnerCategories.map(
                ({ title, description, partners }, index) => {
                  const Icon = categoryIcons[index] ?? FiLayers;
                  return (
                    <div
                      key={title}
                      className="grid gap-6 py-8 grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_1.45fr] md:gap-10"
                    >
                      <span className="flex h-12 w-12 items-center justify-center border border-foreground/20 text-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-semibold text-foreground">
                          {title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {description}
                        </p>
                      </div>
                      <div className="col-span-full md:col-span-1 grid sm:grid-cols-2 gap-3">
                        {partners.map((partner) => (
                          <span
                            key={partner}
                            className="text-sm font-medium text-foreground"
                          >
                            {partner}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </section>

        <section className="px-4" aria-labelledby="partner-benefits-heading">
          <div className="mx-auto max-w-6xl border border-border bg-background px-6 py-10">
            <h2
              id="partner-benefits-heading"
              className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Areas for future collaboration
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                "Technology education and scholarships",
                "Mentorship and professional development",
                "Community events and technical workshops",
                "Research and collaborative technology projects",
                "Open-source initiatives",
                "Community sponsorship and ecosystem support",
              ].map((area) => (
                <div
                  key={area}
                  className="border border-border bg-muted/40 px-4 py-4 text-sm text-muted-foreground"
                >
                  {area}
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-6 text-muted-foreground">
              These are possible ways to work together, not programs or
              commitments already in place. Any collaboration is discussed and
              agreed on individually.
            </p>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default PartnersPage;
