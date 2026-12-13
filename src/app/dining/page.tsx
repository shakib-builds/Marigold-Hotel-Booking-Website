import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { dining } from "@/lib/experiences";

export const metadata: Metadata = pageMeta(dining.metaTitle, dining.hero.text, dining.hero.image);

export default function Page() {
  return <ExperiencePage x={dining} />;
}
