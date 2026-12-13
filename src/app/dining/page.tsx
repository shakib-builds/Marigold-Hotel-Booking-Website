import type { Metadata } from "next";
import { ExperiencePage } from "@/components/experience/ExperiencePage";
import { dining } from "@/lib/experiences";

export const metadata: Metadata = { title: dining.metaTitle };

export default function Page() {
  return <ExperiencePage x={dining} />;
}
