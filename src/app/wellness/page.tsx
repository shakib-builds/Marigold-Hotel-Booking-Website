import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { wellness } from "@/lib/experiences";

export const metadata: Metadata = pageMeta(wellness.metaTitle, wellness.hero.text, wellness.hero.image);

export default function Page() {
  return <ExperiencePage x={wellness} />;
}
