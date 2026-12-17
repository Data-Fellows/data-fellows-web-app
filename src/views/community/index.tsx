import { CommunityLeadCard } from "@/components";
import PageSeo from "@/components/seo/page-seo";
import { site } from "@/constants/site";
import LandingPageLayout from "@/layouts/landing-page";
import Image from "next/image";
import Link from "next/link";
import { FiUsers } from "react-icons/fi";

const programs = [
  {
    title: "Open the community link",
    description:
      "Choose a channel from the community links. Join Discord for conversations with other Fellows.",
  },
  {
    title: "Introduce yourself",
    description:
      "Share what you’re learning and one question. Ask about study partners, peer support or mentorship in your field.",
  },
  {
    title: "Choose a first activity",
    description:
      "Try a Sunday Catchup, a fireside conversation or a workshop. Check Programs for dates and DataCamp scholarship availability.",
  },
  {
    title: "Contribute what you know",
    description:
      "Bring a project to discuss, offer feedback on someone’s work or share a lesson from your field.",
  },
];

type CommunityLead = {
  name: string;
  image: string;
  linkedin: string;
  role: string;
};

const communityLeadGroups: {
  title: string;
  description: string;
  leads: CommunityLead[];
}[] = [
  {
    title: "Founding Data Science Leads",
    description:
      "These contributors supported experiments across AI, machine learning and research-focused projects during earlier Data Fellows initiatives.",
    leads: [
      {
        name: "James Ogunsanya",
        image: "/images/community/James.jpeg",
        linkedin: "https://www.linkedin.com/in/oyindamolajames",
        role: "Founding Data Science Lead",
      },
      {
        name: "Blessing Oludele",
        image: "/images/community/Blessing.jpeg",
        linkedin: "https://www.linkedin.com/in/blessingoludele",
        role: "Founding Data Science Lead",
      },
      {
        name: "Nerat Dazam",
        image: "/images/community/Nerat.jpeg",
        linkedin: "https://www.linkedin.com/in/nerat-dazam",
        role: "Founding Data Science Lead",
      },
    ],
  },
  {
    title: "Founding Data Analytics Leads",
    description:
      "These contributors helped turn business questions into playbooks, dashboards and data storytelling resources for the community.",
    leads: [
      {
        name: "Tijani Ogbuade",
        image: "/images/community/Tijani.jpeg",
        linkedin: "https://www.linkedin.com/in/tijani-ogbuade",
        role: "Founding Data Analytics Lead",
      },
      {
        name: "Agada Joshua",
        image: "/images/community/Agada.jpeg",
        linkedin: "https://www.linkedin.com/in/joshua-agada",
        role: "Founding Data Analytics Lead",
      },
    ],
  },
  {
    title: "Founding Data Engineering Leads",
    description:
      "These contributors supported infrastructure, automation and technical experimentation across Data Fellows initiatives.",
    leads: [
      {
        name: "Oyindamola Victor",
        image: "/images/Oyindamola_Victor_cto.JPG",
        linkedin: "https://www.linkedin.com/in/oyindamolavictor/",
        role: "Founding Data Engineering Lead",
      },
      {
        name: "Wuraola Akeeb",
        image: "/images/community/Wuraola.jpeg",
        linkedin: "https://www.linkedin.com/in/akeebwuraolaayomide",
        role: "Founding Data Engineering Lead",
      },
    ],
  },
];

const CommunityPage = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="Community | Data Fellows"
        description="Join Data Fellows, a global community of professionals, learners and builders who develop skills, collaborate and explore technology together."
        path="/community"
      />
      <div className="space-y-20 md:space-y-24 pt-[85px]">
        <section
          className="df-feature df-ink"
          aria-labelledby="community-hero-heading"
        >
          <div className="df-frame">
            <div>
              <span className="df-label">Community</span>
              <h1 id="community-hero-heading">
                Join <em>Data Fellows.</em>
              </h1>
              <p>
                Join Data Fellows to meet people learning software, data and AI.
                Beginners and experienced builders are welcome.
              </p>
              <a
                href={site.communityUrl}
                className="df-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiUsers />
                Join the community
              </a>
            </div>
            <figure>
              <Image
                src="/images/community/report-group.jpg"
                alt="Community gathering pictured in the Data Fellows impact report"
                width={2048}
                height={1536}
                priority
              />
              <figcaption>Data Fellows · 2026 Impact Report</figcaption>
            </figure>
          </div>
        </section>

        <section
          className="df-frame"
          aria-labelledby="community-programs-heading"
        >
          <div className="df-steps">
            <div className="text-left">
              <h2
                id="community-programs-heading"
                className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Your first steps
              </h2>{" "}
              <div
                className="flex flex-wrap gap-x-10"
                id="community-activities-heading"
              >
                <Link className="df-link" href="/activities">
                  Find a program →
                </Link>
                <Link className="df-link" href="/work">
                  Explore member projects →
                </Link>
              </div>
            </div>
            <div className="divide-y divide-border">
              {programs.map(({ title, description }, index) => (
                <div
                  key={title}
                  className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 py-6 first:pt-0 last:pb-0"
                >
                  <span className="row-span-2 text-brand-blue-label pt-1">
                    <span className="font-mono text-sm">0{index + 1}</span>
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="df-frame pt-12 border-t border-border"
          aria-labelledby="community-leads-heading"
        >
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="text-left">
              <h2
                id="community-leads-heading"
                className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                Community contributors.
              </h2>
              <p className="mt-3 max-w-2xl text-base text-muted-foreground">
                Members have helped host conversations, support learning and
                contribute across Data Fellows activities over the years. These
                roles describe community contributions, not employment.
              </p>
            </div>
            <div className="space-y-10">
              {communityLeadGroups.map(({ title, description, leads }) => (
                <div
                  key={title}
                  className="space-y-6 border-t border-border pt-6"
                >
                  <div className="space-y-2 text-left">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {description}
                    </p>
                  </div>
                  <div className="grid gap-6 md:grid-cols-3">
                    {leads.map((lead) => (
                      <CommunityLeadCard key={lead.name} {...lead} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default CommunityPage;
