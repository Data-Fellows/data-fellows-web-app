import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";

export const CommunityLeadCard = ({
  name,
  image,
  linkedin,
  role,
}: {
  name: string;
  image: string;
  linkedin: string;
  role: string;
}) => {
  return (
    <div className="flex gap-4 items-center">
      <Image
        width={88}
        height={88}
        src={image}
        alt=""
        className="h-20 w-20 shrink-0 object-cover object-top"
      />
      <div className="flex-1">
        <h4 className="font-display text-base font-semibold">{name}</h4>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`LinkedIn profile of ${name}`}
        className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition hover:bg-foreground hover:text-background"
      >
        <FaLinkedin className="h-4 w-4" />
      </a>
    </div>
  );
};
