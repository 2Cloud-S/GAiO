import { LayoutFrame, PageHero } from "@/components/page-elements";
import { AssessmentForm } from "@/components/interactive";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "GEO Assessment Demo",
  description:
    "Preview the three-question GEO readiness assessment GAiO Engine uses to understand your business, audience, and AI search goals. Nothing you enter is saved.",
  path: "/assessment",
});

export default function AssessmentPage() {
  return <LayoutFrame><PageHero eyebrow="Interactive preview" title="Explore a GEO readiness assessment." copy="Preview the three questions GAiO uses to understand your business, audience, and goals. This demo stays in your browser; the information you enter is not submitted or saved." action={false} /><section className="section section-muted"><div className="wrap"><AssessmentForm /></div></section></LayoutFrame>;
}
