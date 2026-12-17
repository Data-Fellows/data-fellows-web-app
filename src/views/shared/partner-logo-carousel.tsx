import Image from "next/image";
import { partnerLogos } from "./partner-logos";
import { useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

type Props = { title?: string; description?: string; className?: string };
export function PartnerLogoCarousel({ title, description, className }: Props) {
  const strip = useRef<HTMLUListElement>(null);
  return (
    <div className={className}>
      <div className="flex items-center gap-3 mb-6">
        <div className="mr-auto">
          {title && <h2 id="partner-logos-heading">{title}</h2>}
          {description && (
            <p className="mt-3 text-muted-foreground max-w-xl">{description}</p>
          )}
        </div>
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            aria-label={dir === 1 ? "Next logos" : "Previous logos"}
            className="p-3 border border-border cursor-pointer hover:border-foreground"
            onClick={() => {
              const row = strip.current;
              if (!row) return;
              const end = row.scrollWidth - row.clientWidth;
              row.scrollLeft =
                dir === 1 && row.scrollLeft >= end - 1
                  ? 0
                  : dir === -1 && row.scrollLeft <= 1
                    ? end
                    : row.scrollLeft + dir * row.clientWidth;
            }}
          >
            {dir === 1 ? <FiArrowRight /> : <FiArrowLeft />}
          </button>
        ))}
      </div>
      <ul
        ref={strip}
        className="flex overflow-x-auto snap-x snap-mandatory border-y border-border bg-white"
        aria-label="Partner logos"
      >
        {partnerLogos.map((p) => (
          <li
            key={p.id}
            className={`w-1/2 sm:w-1/3 lg:w-1/5 shrink-0 snap-start p-6 ${p.className ?? ""}`}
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
      </ul>
    </div>
  );
}
