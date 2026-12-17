import { publicReview } from "@/views/shared/public-review.server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { GetServerSideProps } from "next";
import type { ResourcesPageProps } from "@/views/resources";
export { default } from "@/views/resources";

export const getServerSideProps: GetServerSideProps<
  ResourcesPageProps
> = async ({ req, res }) => {
  const supabase = createSupabaseServerClient({ req, res });
  if (!supabase) {
    return { props: { resources: publicReview()?.resources ?? [] } };
  }

  const { data, error } = await supabase
    .from("resources")
    .select(
      "id, title, description, category, href, image_url, published_date, status, author_name, author_people_slug, original_publisher, topic, featured, is_external_article, editorial_track, created_at, updated_at",
    )
    .eq("status", "published")
    .order("published_date", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[resources] failed to load resources:", error);
  }

  return { props: { resources: data ?? [] } };
};
