import { activities } from "@/constants/activities";
import { site } from "@/constants/site";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function Community() {
  return (
    <section className="df-frame" id="community">
      <span className="df-label">Programs</span>
      <h2 id="community-heading" className="mb-8">
        Where to start
      </h2>
      {activities
        .filter((item) => item.type === "Recurring")
        .map((item) => (
          <a
            key={item.title}
            href={item.registerHref}
            className="df-row"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <small>{item.cadence}</small>
              <strong>{item.title}</strong>
            </div>
            <span>{item.description}</span>
            <FiArrowUpRight />
          </a>
        ))}
      <div className="flex flex-wrap gap-x-8">
        <Link href="/activities" className="df-link">
          Explore all programs →
        </Link>
        <a
          href={site.communityUrl}
          className="df-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Join the community ↗
        </a>
      </div>
    </section>
  );
}
