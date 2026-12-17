import { publicReview } from "@/views/shared/public-review.server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GetServerSideProps } from "next";
import type { ActivitiesPageProps } from "@/views/activities";
export { default } from "@/views/activities/";

export const getServerSideProps: GetServerSideProps<
  ActivitiesPageProps
> = async ({ req, res }) => {
  const supabase = createSupabaseServerClient({ req, res });
  if (!supabase) {
    const data = publicReview();
    return {
      props: {
        challenges: data?.challenges ?? [],
        sessions: data?.sessions ?? [],
      },
    };
  }

  const [
    { data: challenges, error: challengesError },
    { data: sessions, error: sessionsError },
  ] = await Promise.all([
    supabase
      .from("challenges")
      .select(
        "id, slug, title, subtitle, description, start_date, end_date, daily_commitment, member_target, status, cta_join_label, cta_join_href, partner_name, image_url, created_at, updated_at",
      )
      .eq("status", "published")
      .order("start_date", { ascending: false }),
    supabase
      .from("sessions")
      .select(
        "id, title, description, session_date, registration_url, registration_mode, replay_url, image_url, status, created_at, updated_at",
      )
      .eq("status", "published")
      .order("session_date", { ascending: false }),
  ]);

  // A query error here used to fall through to an empty array with no
  // signal at all -- that's exactly how the Fireside session and Cisco
  // Challenge silently vanished from this page when a column didn't exist
  // yet. Logging server-side means a future occurrence shows up in Vercel
  // logs instead of just looking like "nothing to show".
  if (challengesError) {
    console.error("[activities] failed to load challenges:", challengesError);
  }
  if (sessionsError) {
    console.error("[activities] failed to load sessions:", sessionsError);
  }

  return { props: { challenges: challenges ?? [], sessions: sessions ?? [] } };
};
