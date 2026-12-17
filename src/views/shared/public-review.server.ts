import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Resource } from "@/types/resource";
import type { ChallengeWithDays } from "@/types/challenge";
import type { Session } from "@/types/session";

type PublicReview = {
  resources: Resource[];
  challenges: ChallengeWithDays[];
  sessions: Session[];
};

// Only read the local snapshot when reviewing public pages without a database.
// It contains published page props, never login data or registration records.
export function publicReview(): PublicReview | undefined {
  if (process.env.NEXT_PUBLIC_APP_ENV !== "preview") return;
  const path = join(process.cwd(), ".public-review.json");
  if (existsSync(path)) return JSON.parse(readFileSync(path, "utf8"));
}
