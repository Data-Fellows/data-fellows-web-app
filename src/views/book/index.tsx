import { HubSpotMeetingsEmbed } from "@/components/custom/hubspot-meetings-embed";
import PageSeo from "@/components/seo/page-seo";
import { hubspot } from "@/constants/site";
import LandingPageLayout from "@/layouts/landing-page";
import Link from "next/link";

const BookPage = () => {
  return (
    <LandingPageLayout>
      <PageSeo
        title="Book a Session | Data Fellows"
        description="Book a session with Data Fellows about the Studio, a technical project, or a possible collaboration."
        path="/book"
      />
      <div className="space-y-12 pt-[85px]">
        <section className="df-lead df-sky" aria-labelledby="book-hero-heading">
          <div className="df-frame">
            <div>
              <span className="df-label">Studio · Book a session</span>
              <h1 id="book-hero-heading">
                Talk through <em>one problem.</em>
              </h1>
            </div>
            <div>
              <p>
                Meet with us to discuss a first version, a workflow or a
                possible collaboration. Bring a question or an example of how
                things work today.
              </p>
            </div>
          </div>
        </section>

        <section
          className="px-4 sm:px-6"
          aria-labelledby="book-calendar-heading"
        >
          <div className="mx-auto max-w-4xl">
            <h2 id="book-calendar-heading" className="mb-6">
              Choose a time
            </h2>
            <p className="mb-5 text-muted-foreground">
              Prefer a separate window?{" "}
              <a
                href={hubspot.meetingsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-blue-label font-semibold underline"
              >
                Open the booking calendar
              </a>
            </p>
            <HubSpotMeetingsEmbed meetingUrl={hubspot.meetingsUrl} />
            <p className="text-xs leading-5 text-muted-foreground">
              HubSpot provides this scheduler. Booking details are shared with
              HubSpot and Data Fellows so we can arrange the session. See our{" "}
              <Link
                href="/privacy"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Privacy Notice
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default BookPage;
