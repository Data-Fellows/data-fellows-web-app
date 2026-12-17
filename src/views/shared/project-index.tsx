import Image from "next/image";
import { foundingTeam, engineers } from "./team";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { portfolioProjects } from "@/constants/portfolio";

export const projects = portfolioProjects.filter(
  (p) => !p.slug.startsWith("inscend"),
);

const team = [...foundingTeam, ...engineers];

export function ProjectRows({ items }: { items: typeof projects }) {
  return (
    <div>
      {items.map((p) => {
        const person = team.find(
          (member) => member.name === p.contributors[0]?.name,
        );
        return (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="df-row df-project-row"
          >
            <div>
              <small>{p.projectOrigin}</small>
              <strong>{p.name}</strong>
            </div>
            <span>
              {p.headline}
              <small className="mt-2">{p.projectStatus}</small>
            </span>
            <div className="df-byline">
              {person && (
                <Image
                  src={person.image}
                  alt=""
                  width={44}
                  height={44}
                  className="rounded-full w-11 h-11 object-cover object-top"
                />
              )}{" "}
              {p.contributors.map((c) => c.name).join(", ")}
            </div>
            <FiArrowUpRight aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}
