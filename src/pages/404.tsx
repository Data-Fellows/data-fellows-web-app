import LandingPageLayout from "@/layouts/landing-page";
import Link from "next/link";
export default function NotFound() {
  return (
    <LandingPageLayout>
      <div className="pt-[85px]">
        <section className="df-lead df-ink">
          <div className="df-frame">
            <div>
              <span className="df-label">404</span>
              <h1>
                Page <em>not found.</em>
              </h1>
            </div>
            <div>
              <p>
                We couldn’t find that page. Start at the homepage or browse
                community programs.
              </p>
              <Link className="df-button" href="/">
                Go home →
              </Link>
              <Link className="df-link" href="/activities">
                Programs →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
}
