import Opening from "@/views/shared/opening";
import ImpactReportAnnouncement from "@/components/custom/impact-report-announcement";
import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import React from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import Fellows from "./fellows";

const destinations = [
  [
    "community",
    "Programs",
    "Find a workshop, scholarship or challenge.",
    "/activities",
  ],
  [
    "selected-work",
    "Projects",
    "See what contributors built and how it works.",
    "/work",
  ],
  [
    "impact",
    "Impact",
    "Read member stories and the evidence behind our numbers.",
    "/impact",
  ],
  [
    "who-we-are",
    "About",
    "Meet the team and follow the story from 2022.",
    "/about",
  ],
  [
    "resources",
    "Insights",
    "Read published articles by community members.",
    "/resources",
  ],
  [
    "partners",
    "Partnerships",
    "Explore training partners and ways to collaborate.",
    "/partners",
  ],
];

const Home: React.FC = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="Data Fellows | Building Technology Through Community"
        description="Data Fellows is a global, community-led technology organization connecting professionals, learners and builders across data, AI and software development."
        path="/"
      />
      <ImpactReportAnnouncement />
      <div className="space-y-16 md:space-y-20">
        <Opening />
        <Fellows />
        <section className="df-frame" id="cta-heading">
          <span className="df-label">Explore Data Fellows</span>
          <h2 className="mb-8">Where to start</h2>
          {destinations.map(([id, title, text, href]) => (
            <Link key={id} id={id} href={href} className="df-row">
              <strong id={id + "-heading"}>{title}</strong>
              <span>{text}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          ))}
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default Home;
