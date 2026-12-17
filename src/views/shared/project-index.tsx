import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { portfolioProjects } from "@/constants/portfolio";

export const projects = portfolioProjects.filter(
  (p) => !p.slug.startsWith("inscend"),
);

export function ProjectRows({ items }: { items: typeof projects }) {
  return (
    <div>
      {items.map((p) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className="df-row">
          <div>
            <small>{p.projectOrigin}</small>
            <strong>{p.name}</strong>
          </div>
          <span>{p.headline}</span>
          <FiArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
