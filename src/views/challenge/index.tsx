import PageSeo from "@/components/seo/page-seo";
import LandingPageLayout from "@/layouts/landing-page";
import type { ChallengeWithDays } from "@/types/challenge";
import { challengeTabs, ChallengeTabId } from "@/constants/challenge-tabs";
import Link from "next/link";
import { useRouter } from "next/router";
import { FiUsers } from "react-icons/fi";
import CertificateTab from "./tabs/certificate-tab";
import CheckInTab from "./tabs/check-in-tab";
import HomeTab from "./tabs/home-tab";
import TrackerTab from "./tabs/tracker-tab";
import WallTab from "./tabs/wall-tab";

export type ChallengePageProps = {
  challenge: ChallengeWithDays | null;
};

const isChallengeTabId = (value: unknown): value is ChallengeTabId =>
  typeof value === "string" && challengeTabs.some((tab) => tab.id === value);

const ChallengePage = ({ challenge }: ChallengePageProps) => {
  const router = useRouter();
  const activeTab = isChallengeTabId(router.query.tab)
    ? router.query.tab
    : "home";

  const setTab = (tab: ChallengeTabId) => {
    router.push(
      { pathname: router.pathname, query: { ...router.query, tab } },
      undefined,
      { shallow: true },
    );
  };

  if (!challenge) {
    return (
      <LandingPageLayout>
        <div className="px-4 pt-28 sm:px-6 md:pt-32">
          <div className="mx-auto max-w-3xl border border-border bg-muted/40 px-6 py-16 text-center">
            <h1 className="font-display text-2xl font-semibold text-foreground">
              This challenge isn&apos;t available.
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              It may have been unpublished, or the link is incorrect.
            </p>
            <Link
              href="/activities"
              className="mt-6 inline-flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
            >
              See all activities
            </Link>
          </div>
        </div>
      </LandingPageLayout>
    );
  }

  return (
    <LandingPageLayout>
      <PageSeo
        title={`${challenge.title} | Data Fellows`}
        description={
          challenge.subtitle ||
          challenge.description ||
          `Join ${challenge.title}, a Data Fellows community challenge.`
        }
        path={`/activities/challenges/${challenge.slug}`}
      />
      <div className="space-y-10 pt-[85px]">
        <section className="df-sky">
          <div className="df-frame space-y-6 py-12">
            <div className="space-y-4">
              <span className="font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <Link
                  href="/activities"
                  className="text-brand-blue-label hover:underline"
                >
                  ← Programs
                </Link>{" "}
                &nbsp; / &nbsp; Challenge
              </span>
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#102738] sm:text-6xl">
                {challenge.title}
              </h1>
              {challenge.subtitle ? (
                <p className="max-w-2xl text-base text-muted-foreground">
                  {challenge.subtitle}
                </p>
              ) : null}
              <Link
                href={challenge.cta_join_href || "https://bit.ly/m/datafellows"}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto inline-flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:bg-foreground/90"
              >
                <FiUsers className="h-4 w-4" />
                {challenge.cta_join_label || "Join the Challenge"}
              </Link>
            </div>

            <div className="df-filters border-t border-border pt-6">
              {challengeTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeTab === tab.id}
                  onClick={() => setTab(tab.id)}
                  className={`border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition ${
                    activeTab === tab.id
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            {activeTab === "home" ? <HomeTab challenge={challenge} /> : null}
            {activeTab === "tracker" ? (
              <TrackerTab challenge={challenge} />
            ) : null}
            {activeTab === "check-in" ? (
              <CheckInTab challenge={challenge} />
            ) : null}
            {activeTab === "wall" ? <WallTab challenge={challenge} /> : null}
            {activeTab === "certificate" ? (
              <CertificateTab challenge={challenge} />
            ) : null}
          </div>
        </section>
      </div>
    </LandingPageLayout>
  );
};

export default ChallengePage;
