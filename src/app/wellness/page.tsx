import type { Metadata } from "next";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { wellness } from "@/lib/experiences";

export const metadata: Metadata = { title: wellness.metaTitle };

export default function Page() {
  return <ExperiencePage x={wellness} />;
}
