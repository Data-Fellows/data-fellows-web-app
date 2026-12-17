import { products } from "@/constants/products";
import { impactStats, site } from "@/constants/site";
import Image from "next/image";
import Link from "next/link";

import { useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiArrowLeft } from "react-icons/fi";
import s from "./opening.module.css";

const project = products.find(({ key }) => key === "bizpilot")!;
const steps = [
  [
    "Talk",
    "We talk through one problem and what a good outcome would look like for your team.",
  ],
  [
    "Review",
    "We review the materials you share, such as spreadsheets, sketches or process notes.",
  ],
  [
    "Recommend",
    "We show you what we found, recommend a way forward and agree on the scope with you.",
  ],
  [
    "Deliver",
    "We build the agreed work, walk you through it and hand it over to your team.",
  ],
];

export function Artifact() {
  const [index, setIndex] = useState(0);
  const slide = project.slides[index];
  return (
    <figure className={s.art}>
      <div className={s.board}>
        <Image
          priority
          src={slide.image}
          alt={slide.caption}
          width={1015}
          height={804}
        />
      </div>
      <figcaption>
        <span aria-live="polite">
          0{index + 1} / 02 &nbsp; {slide.title}
        </span>
        {[-1, 1].map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={
              direction < 0 ? "Previous project screen" : "Next project screen"
            }
            onClick={() =>
              setIndex(
                (index + direction + project.slides.length) %
                  project.slides.length,
              )
            }
          >
            {direction < 0 ? <FiArrowLeft /> : <FiArrowRight />}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}

// Original photographs from the published 2026 impact report, pages 1 and 5.
function Photos() {
  return (
    <figure className={s.photos}>
      <Image
        priority
        src="/images/community/report-gathering.jpg"
        width={1280}
        height={960}
        alt="Data Fellows community members at a Microsoft Responsible AI event"
      />
      <Image
        priority
        src="/images/community/report-pair.jpg"
        width={460}
        height={613}
        alt="Two community members wearing conference badges"
      />
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <path
          d="M16 46L22 8M33 54L59 20M44 69L77 57"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
        />
      </svg>
    </figure>
  );
}

function Proof() {
  return (
    <Link href="/impact" className={s.proof}>
      {impactStats.slice(0, 2).map((stat) => (
        <span key={stat.label}>
          <strong>
            {stat.value.toLocaleString("en-US")}
            {stat.suffix}
          </strong>
          {stat.label}
        </span>
      ))}
    </Link>
  );
}

function ProjectText() {
  return (
    <div>
      <div className={s.label}>Past product exploration</div>
      <h2>{project.name}</h2>
      <p>
        We built two dashboards to help data professionals find project work.
        Fellows could show their skills and track applications. Businesses could
        post a problem and review applicants.
      </p>
      <Link className={s.more} href={`/work/${project.key}`}>
        Explore the project <FiArrowRight />
      </Link>
    </div>
  );
}

function StudioIntro() {
  return (
    <div>
      <div className={s.label}>Data Fellows Studio · Paid client work</div>
      <h1>What do you need to build?</h1>
      <p>We build software for founder-led B2B companies and consultancies.</p>
      <div className={s.offers}>
        <Link href="/book">
          <strong>
            Build a first version <FiArrowRight />
          </strong>
          Book a session to scope a product or internal tool.
        </Link>
        <Link href="/contact">
          <strong>
            Fix a manual workflow <FiArrowRight />
          </strong>
          Tell us where your team repeats work across tools.
        </Link>
      </div>
    </div>
  );
}

function Process() {
  return (
    <section className={s.process}>
      <div className={s.wrap}>
        <h2>How we work with you</h2>
        <ol>
          {steps.map(([title, text], i) => (
            <li key={title}>
              <h3>
                <span>0{i + 1}</span> {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Opening({ studio = false }) {
  return (
    <div data-opening className={`${s.root} ${s.ink}`}>
      <section className={s.hero} id={studio ? "studio-intro" : "hero"}>
        <div className={`${s.wrap} ${s.split}`}>
          {studio ? (
            <StudioIntro />
          ) : (
            <div>
              <div className={s.label}>Data Fellows · Global community</div>
              <h1>
                Learn by
                <br />
                building <em>together.</em>
              </h1>
              <p>
                Join a community of people learning and building across
                software, data and AI. Meet peers, share what you know and work
                on projects together.
              </p>
              <a
                className={s.join}
                href={site.communityUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join the community <FiArrowUpRight />
              </a>
              <div className={s.hire}>
                Have a paid project?{" "}
                <Link href="/studio">
                  Hire Data Fellows Studio <FiArrowRight />
                </Link>
              </div>
            </div>
          )}
          <div>
            <Artifact />
            {studio ? (
              <Link href="/work/bizpilot" className={s.more}>
                BizPilot AI · Past product exploration <FiArrowUpRight />
              </Link>
            ) : (
              <ProjectText />
            )}
            {studio && (
              <div className={s.login}>
                <a
                  href={site.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Client and team sign-in <FiArrowUpRight />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      {studio ? (
        <Process />
      ) : (
        <section id="pillars" className={s.next}>
          <div className={`${s.wrap} ${s.split}`}>
            <Photos />
            <div>
              <div className={s.label}>Community</div>
              <h2>Find your people.</h2>
              <p>
                Meet other builders at workshops, learn from mentors and share
                your own projects.
              </p>
              <Link className={s.more} href="/community">
                Meet the community <FiArrowRight />
              </Link>
              <Proof />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
