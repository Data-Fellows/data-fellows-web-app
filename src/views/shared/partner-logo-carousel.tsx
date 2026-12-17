import Image from "next/image";
import { partnerLogos } from "./partner-logos";
import Slideshow from "./slideshow";

type Props = { title?: string; description?: string; className?: string };
export function PartnerLogoCarousel({ title, description, className }: Props) {
  return (
    <div className={className}>
      <Slideshow
        label={title ?? "Partner logos"}
        headingId={title ? "partner-logos-heading" : undefined}
        description={description}
        itemLabel="partner"
        trackClass="auto-cols-[50%] sm:auto-cols-[33.333%] lg:auto-cols-[20%] border-y border-border bg-white"
      >
        {partnerLogos.map((p) => (
          <li
            key={p.id}
            className={`min-w-0 snap-start p-6 ${p.className ?? ""}`}
          >
            <Image
              src={p.logo}
              alt={p.name}
              width={160}
              height={80}
              className="object-contain h-20 w-full"
            />
          </li>
        ))}
      </Slideshow>
    </div>
  );
}
