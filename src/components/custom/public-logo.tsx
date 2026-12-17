import Image from "next/image";
import Link from "next/link";

// This file includes the script and the FELLOWS lettering. Always give the
// gold and white artwork a dark surface, independent of the page theme.
export default function PublicLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      className="df-logo"
      href="/"
      aria-label="Data Fellows home"
      onClick={onClick}
    >
      <Image
        src="/svgs/landing-page/Logo.svg"
        alt="Data Fellows"
        width={233}
        height={224}
        unoptimized
        priority
      />
    </Link>
  );
}
