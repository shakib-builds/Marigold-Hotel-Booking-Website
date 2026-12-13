import type { Metadata } from "next";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { meetings } from "@/lib/experiences";

export const metadata: Metadata = { title: meetings.metaTitle };

export default function Page() {
  return <ExperiencePage x={meetings} />;
}
