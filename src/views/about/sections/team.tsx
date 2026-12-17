import Image from "next/image";
import Link from "next/link";
import { engineers, foundingTeam } from "@/views/shared/team";
export default function TeamSection() {
  return (
    <section className="df-frame" aria-labelledby="team-heading">
      <span className="df-label">Team</span>
      <h2 id="team-heading">Meet the team</h2>
      <p className="max-w-2xl mt-4 mb-8 text-muted-foreground">
        The founding team and engineers work across community operations,
        software and data. The People directory also includes advisors and
        community leads.
      </p>
      <div className="divide-y divide-border border-y border-border">
        {[...foundingTeam, ...engineers].map((person) => (
          <Link
            className="group grid items-center grid-cols-[92px_1fr] md:grid-cols-[140px_1fr_2fr] gap-5 md:gap-10 py-6"
            key={person.name}
            href={
              "/people#" +
              person.name
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9\s-]/g, "")
                .replace(/\s+/g, "-")
            }
          >
            <div className="relative aspect-square">
              <Image
                alt=""
                src={person.image}
                fill
                sizes="(max-width:767px) 92px,140px"
                className="object-cover object-top"
                style={{
                  objectPosition:
                    "objectPosition" in person &&
                    typeof person.objectPosition === "string"
                      ? person.objectPosition
                      : undefined,
                }}
              />
            </div>
            <div>
              <strong className="block group-hover:underline">
                {person.name} →
              </strong>
              <span className="text-sm text-muted-foreground">
                {person.role}
              </span>
            </div>
            <p className="text-sm col-span-full md:col-span-1 text-muted-foreground">
              {person.tagline}
            </p>
          </Link>
        ))}
      </div>
      <Link className="df-link" href="/people">
        All profiles and advisors →
      </Link>
    </section>
  );
}
