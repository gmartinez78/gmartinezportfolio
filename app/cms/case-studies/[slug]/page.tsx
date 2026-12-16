import { fallbackCaseStudies } from "@/lib/cms/fallback";
import { CmsCaseStudyEditorClient } from "./editor-client";

export default async function CmsCaseStudyEditorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CmsCaseStudyEditorClient slug={slug} />;
}

export function generateStaticParams() {
  return [{ slug: "new" }, ...fallbackCaseStudies.map((study) => ({ slug: study.slug }))];
}
