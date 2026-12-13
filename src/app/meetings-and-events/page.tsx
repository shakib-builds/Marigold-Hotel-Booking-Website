import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { meetings } from "@/lib/experiences";

export const metadata: Metadata = pageMeta(meetings.metaTitle, meetings.hero.text, meetings.hero.image);

export default function Page() {
  return <ExperiencePage x={meetings} />;
}
