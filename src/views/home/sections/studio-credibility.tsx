import AffiliationMarks from "@/components/custom/affiliation-marks";
import AvatarStack from "@/components/custom/avatar-stack";
import { affiliationOrder } from "@/constants/affiliations";
import { foundingTeam } from "@/views/shared/team";
import Link from "next/link";

export default function StudioCredibility() {
  return (
    <section
      id="studio-credibility"
      className="df-frame df-experience"
      aria-labelledby="studio-credibility-heading"
    >
      <div>
        <span className="df-label mb-4">Team experience</span>
        <h2 id="studio-credibility-heading">Who you’ll work with</h2>
        <p className="mt-5 text-muted-foreground">
          Our team has worked at PwC, Cohere and Andela, with experience in
          enterprise consulting, software engineering, data infrastructure and
          AI.
        </p>
      </div>
      <div>
        <AffiliationMarks keys={affiliationOrder} size="md" />
        <div className="mt-6 flex items-center gap-4 flex-wrap">
          <AvatarStack people={foundingTeam} />
          <Link
            href="/people"
            className="text-brand-blue-label font-semibold hover:underline"
          >
            Read team profiles →
          </Link>
        </div>
      </div>
    </section>
  );
}
