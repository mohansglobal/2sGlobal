import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetailSection } from "@/components/case-studies/CaseStudyDetailSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { DETAILED_CASE_STUDIES } from "@/data/site-content";

interface CaseStudyDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return DETAILED_CASE_STUDIES.map((study) => ({
    id: study.id,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const study = DETAILED_CASE_STUDIES.find((item) => item.id === id);

  if (!study) {
    return {
      title: "Case Study Not Found — 2S Global Technologies Ltd.",
    };
  }

  return {
    title: `${study.title} — Case Study | 2S Global Technologies Ltd.`,
    description: study.executiveSummary,
  };
}

/**
 * Dynamic Case Study Details page matching the shared 2S Global design system shell.
 */
export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailPageProps) {
  const { id } = await params;
  const study = DETAILED_CASE_STUDIES.find((item) => item.id === id);

  if (!study) {
    notFound();
  }

  const sameDomain = DETAILED_CASE_STUDIES.filter(
    (item) => item.id !== study.id && item.domain === study.domain
  );
  const otherDomains = DETAILED_CASE_STUDIES.filter(
    (item) => item.id !== study.id && item.domain !== study.domain
  );
  const relatedStudies = [...sameDomain, ...otherDomains].slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CaseStudyDetailSection study={study} relatedStudies={relatedStudies} />
      </main>
      <Footer />
    </div>
  );
}
