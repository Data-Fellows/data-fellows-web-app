import Link from "next/link";
import { PartnerLogoCarousel } from "../../shared/partner-logo-carousel";
export default function Partners() {
  return (
    <section className="df-frame" id="partners">
      <span className="df-label">Community network</span>
      <h2 id="partners-heading" className="mb-8">
        Training partners and startup programs
      </h2>
      <PartnerLogoCarousel />
      <Link href="/partners" className="df-link">
        Explore the network →
      </Link>
    </section>
  );
}
