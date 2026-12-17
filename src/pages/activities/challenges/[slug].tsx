import { publicReview } from "@/views/shared/public-review.server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GetServerSideProps } from "next";
import type { ChallengePageProps } from "@/views/challenge";
export { default } from "@/views/challenge/";

export const getServerSideProps: GetServerSideProps<
  ChallengePageProps
> = async ({ params, req, res }) => {
  const slug = params?.slug;
  if (typeof slug !== "string") {
    return { props: { challenge: null } };
  }

  const supabase = createSupabaseServerClient({ req, res });
  if (!supabase) {
    return {
      props: {
        challenge:
          publicReview()?.challenges.find((c) => c.slug === slug) ?? null,
      },
    };
  }

  const { data } = await supabase
    .from("challenges")
    .select(
      "id, slug, title, subtitle, description, start_date, end_date, daily_commitment, member_target, status, cta_join_label, cta_join_href, partner_name, image_url, created_at, updated_at, challenge_days(id, challenge_id, day_number, title, lesson_url, resources_url, summary)",
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (!data) {
    return { props: { challenge: null } };
  }

  const challenge_days = [...(data.challenge_days ?? [])].sort(
    (a, b) => a.day_number - b.day_number,
  );

  return { props: { challenge: { ...data, challenge_days } } };
};
