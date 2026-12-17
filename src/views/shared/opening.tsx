import { products } from "@/constants/products";
import { impactStats, site } from "@/constants/site";
import Image from "next/image";
import Link from "next/link";

import { useRef, useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiArrowLeft,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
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

function Artifact() {
  const [index, setIndex] = useState(0);
  const slide = project.slides[index];
  const viewer = useRef<HTMLDialogElement>(null);
  const move = (step: number) =>
    setIndex((i) => (i + step + project.slides.length) % project.slides.length);
  const controls = (
    <div className={s.controls}>
      <button
        type="button"
        aria-label="Previous project screen"
        onClick={() => move(-1)}
      >
        <FiArrowLeft />
      </button>
      <button
        type="button"
        aria-label="Next project screen"
        onClick={() => move(1)}
      >
        <FiArrowRight />
      </button>
    </div>
  );
  return (
    <figure className={s.art}>
      <button
        className={s.board}
        type="button"
        aria-label="Enlarge project screen"
        aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}
      >
        <Image
          priority
          unoptimized
          src={slide.image}
          alt={slide.caption}
          width={1015}
          height={804}
        />
        <span>
          <FiMaximize2 />
        </span>
      </button>
      <figcaption>
        <div aria-live="polite">
          <span>
            0{index + 1} / 0{project.slides.length}
          </span>{" "}
          {slide.title}
        </div>
        {controls}
      </figcaption>
      <dialog
        className={s.viewer}
        ref={viewer}
        aria-label="BizPilot AI project screens"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        onClick={(e) => {
          if (e.target === viewer.current) viewer.current.close();
        }}
      >
        <div>
          <div className={s.bar}>
            <strong>{project.name}</strong>
            <button
              type="button"
              aria-label="Close project screen"
              onClick={() => viewer.current?.close()}
            >
              <FiX />
            </button>
          </div>
          <Image
            unoptimized
            src={slide.image}
            alt={slide.caption}
            width={1015}
            height={804}
          />
          <div className={s.bar}>
            <p aria-live="polite">{slide.title}</p>
            {controls}
          </div>
        </div>
      </dialog>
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
    <div className={s.project}>
      <h2>
        <Link href={`/work/${project.key}`}>
          {project.name} <FiArrowUpRight />
        </Link>
      </h2>
      <span>Past project</span>
      <p>
        We built two dashboards so businesses could post data problems and
        Fellows could find projects and track applications.
      </p>
    </div>
  );
}

function StudioIntro() {
  return (
    <div>
      <div className={s.label}>Data Fellows Studio · Paid client work</div>
      <h1 id="studio-hero-heading">
        Software for <em>your team.</em>
      </h1>
      <p>
        We help founders and consulting teams turn a product idea into working
        software or automate a task that takes up their week.
      </p>
      <div id="studio-offers-heading" className={s.offers}>
        <Link href="/book">
          <strong>
            Build a first version <FiArrowRight />
          </strong>
          Book a session to scope the first working version of your product or
          internal tool.
        </Link>
        <Link href="/contact">
          <strong>
            Fix a manual workflow <FiArrowRight />
          </strong>
          Tell us where you copy data or check spreadsheets by hand. We can
          connect tools and automate repeated steps.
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
      <section
        className={studio ? s.hero : `${s.hero} ${s.home}`}
        id={studio ? "studio-intro" : "hero"}
      >
        <div className={`${s.wrap} ${s.split}`}>
          {studio ? (
            <StudioIntro />
          ) : (
            <div>
              <div className={s.label}>Data Fellows community</div>
              <h1 id="hero-heading">
                Learn by
                <br />
                building <em>together.</em>
              </h1>
              <p>
                Learn software development, data and AI with peers. Join a
                workshop, find a study group or build a project together.
              </p>
              <div className={s.paths} id="home-studio-heading">
                <a
                  className={s.join}
                  href={site.communityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join the community <FiArrowUpRight />
                </a>
                <Link className={s.hire} href="/studio">
                  Hire our Studio <FiArrowRight />
                </Link>
              </div>
            </div>
          )}
          <div>
            {studio ? (
              <figure>
                {/* Licensed illustration from Unsplash, photo-1581291518633-83b4ebd1d83e */}
                <Image
                  src="/images/studio-wireframes.jpg"
                  width={1200}
                  height={800}
                  priority
                  alt="Sketching a sequence of app screens on paper"
                />
                <figcaption className="mt-5 text-base leading-relaxed text-[#d3e2ee]">
                  A sketch, a spreadsheet or a description of one task is enough
                  for a first conversation.
                </figcaption>
              </figure>
            ) : (
              <>
                <Artifact />
                <ProjectText />
              </>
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
              <h2 id="pillars-heading">Find your people.</h2>
              <p>
                Bring a question to Sunday Catchup, find a study partner or show
                the community something you’ve built.
              </p>
              <Link className={s.more} href="/community">
                How to join <FiArrowRight />
              </Link>
              <Proof />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
