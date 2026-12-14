import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LayoutFrame, CTA } from "@/components/page-elements";
import { BlogPostCard } from "@/components/blog-post-card";
import { TeamCard } from "@/components/team-card";
import { Marquee } from "@/components/ui/marquee";
import { AiOverviewProofList } from "@/components/ai-overview-proof";
import { SocialProofBadges } from "@/components/social-proof-badges";
import { GeoEraBillboard } from "@/components/geo-era-billboard";
import { GeoAiChatDemo } from "@/components/geo-ai-chat-demo";
import { HeroGeoMap } from "@/components/hero-geo-map";
import { HeroMosaicBg } from "@/components/hero-mosaic-bg";
import { CountUp, EngineCloud, HeroFloatIcon, Highlighter, KineticText, LineShadowText, PixelProof } from "@/components/visuals";
import { GeoMethodBento } from "@/components/geo-method-bento";
import { ProductDemoWindow } from "@/components/product-demo-window";
import { blogHref, blogListingHref, exampleEngagements, faqs, methodSteps, proofs, team } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { getLatestInsightPosts } from "@/sanity/lib/posts";

export const metadata = buildPageMetadata({ path: "/" });

/** Refresh homepage Insights after Studio publishes. */
export const revalidate = 60;

export default async function HomePage() {
  const latestInsights = await getLatestInsightPosts(3);

  return <LayoutFrame>
    <section className="hero">
      <HeroMosaicBg />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI search visibility for your business</p>
          <h1 className="display headline">
            <span className="headline-line">Be the <LineShadowText>answer</LineShadowText></span>
            <span className="headline-line">AI finds.<HeroFloatIcon /></span>
          </h1>
          <p className="lede">We find where AI answers miss your business and improve the pages those answers cite—across ChatGPT, Google AI Overviews, Perplexity, and more.</p>
          <div className="hero-actions">
            <Link className="btn btn-neutral button button-signal" href="/assessment">Try the assessment demo <ArrowRight size={16} /></Link>
            <Link className="btn btn-ghost button button-ghost" href="#how-it-works">See how it works</Link>
            <p className="hero-action-note">A three-step preview · Nothing you enter is submitted</p>
          </div>
        </div>
        <div className="hero-geo-slot" aria-hidden="true">
          <HeroGeoMap />
        </div>
      </div>
    </section>

    <section className="section section-search-shift">
      <div className="wrap">
        <GeoEraBillboard />
        <GeoAiChatDemo />
      </div>
    </section>

    <section id="engine-landscape" className="section section-dark section-zip-end">
      <div className="wrap">
        <div className="split-head">
          <div>
            <p className="eyebrow">Where your customers search</p>
            <h2 className="display section-title">Be understood across AI search.</h2>
          </div>
          <p className="lede">People ask AI tools for recommendations and explanations. We help your business appear accurately in those answers, with credible sources behind the claims.</p>
        </div>
        <EngineCloud />
      </div>
      {/* Zip-open corner: peels the dark plane into the muted section below */}
      <div className="section-zip" aria-hidden="true">
        <span className="section-zip__well" />
        <span className="section-zip__mouth" />
        <span className="section-zip__rail" />
      </div>
    </section>

    <section id="how-it-works" className="section section-muted"><div className="wrap"><div className="section-intro how-it-works-intro"><p className="eyebrow">How we work</p><h2 className="display section-title">A clear process for better AI visibility.</h2><p className="lede">We find where your business is missing from AI answers, strengthen the information behind it, and track what changes.</p></div><GeoMethodBento steps={methodSteps} /><div className="print-signal"><span className="print-bars"><i /><i /><i /><i /></span> Audit → improve → monitor</div></div></section>
    <KineticText text="Make your expertise machine-readable" />

    <section className="section section-product-demo">
      <div className="product-demo-section__backdrop" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow product-demo-section__eyebrow">Illustrative product preview</p>
        <h2 className="display section-title product-demo-section__title">Turn AI answers into clear next steps.</h2>
        <p className="lede product-demo-section__lede">Example screens and metrics show how visibility, citations, and content priorities can fit into one workspace.</p>
        <ProductDemoWindow />
      </div>
    </section>

    <section className="section section-dark"><div className="wrap"><div className="proof-intro"><div><p className="eyebrow">How we show progress</p><h2 className="display section-title">See the evidence behind each recommendation.</h2></div><p className="lede">Review the priority questions, sources, content changes, and signals of progress behind the work.</p></div><div className="proof-layout"><PixelProof /><div className="proof-side"><div className="metric-card"><span className="sample-label">Method, not a client metric</span><CountUp value={5} suffix=" stages" /><p>Discovery, architecture, <Highlighter action="highlight" color="#e1e1e1" animationDuration={650} iterations={1} multiline={false} padding={1} isView>authority</Highlighter>, validation, and monitoring—one practical operating system.</p></div><div className="sample-card"><span className="sample-label">Evidence discipline</span><p>Every proof surface is designed to distinguish approved evidence from illustrative sample content.</p></div></div></div></div></section>

    <section className="section section-dark">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">AI-result gallery</p>
          <h2 className="display section-title">How a useful query can lead to a defensible source.</h2>
          <p className="gallery-caveat">Screenshots from Google Search. AI&nbsp;Overviews vary by query, region, and time—each is one observed instance, not a promise of permanent visibility.</p>
        </div>
        <AiOverviewProofList variant="featured" />
      </div>
      <div className="gallery-marquee">
        <Marquee pauseOnHover className="[--duration:36s] [--gap:var(--space-4)]">
          {proofs.map((proof) => (
            <article className="query-card" key={proof.company}>
              <strong>{proof.query}</strong>
              <small>Source: {proof.source}</small>
            </article>
          ))}
        </Marquee>
        <div className="gallery-marquee-fade gallery-marquee-fade-left" aria-hidden="true" />
        <div className="gallery-marquee-fade gallery-marquee-fade-right" aria-hidden="true" />
      </div>
    </section>

    <section className="section section-dark social-proof-section" aria-label="Social proof">
      <div className="wrap">
        <SocialProofBadges />
      </div>
    </section>

    <section className="section"><div className="velocity-tape" aria-hidden="true"><span>CLARITY · CONTEXT · CORROBORATION · CLARITY · CONTEXT · CORROBORATION · </span></div><div className="wrap" style={{ paddingTop: "var(--space-12)" }}><div className="section-intro"><p className="eyebrow">Example engagements</p><h2 className="display section-title">How the work takes shape, step by step.</h2><p className="lede">Illustrative engagement shapes—not named clients. Each shows a problem, the action we take, and what you receive.</p></div><div className="testimonial-grid engagement-grid">{exampleEngagements.map((engagement) => <article className="engagement-card" key={engagement.sector}><span className="engagement-card__sector">{engagement.sector}</span><dl className="engagement-card__list"><div><dt>Problem</dt><dd>{engagement.problem}</dd></div><div><dt>Action</dt><dd>{engagement.action}</dd></div><div><dt>Deliverable</dt><dd>{engagement.deliverable}</dd></div></dl></article>)}</div></div></section>

    <section className="section section-muted"><div className="wrap"><div className="split-head"><div><p className="eyebrow">The people behind the method</p><h2 className="display section-title">Senior specialists. One shared standard of proof.</h2></div><Link className="button button-ghost" href="/about">Meet the team <ArrowRight size={16} /></Link></div><div className="team-grid">{team.map((person) => <TeamCard key={person.name} name={person.name} role={person.role} about={person.about} initials={person.initials} avatarTone={person.avatarTone} email={person.email} imageSrc={person.imageSrc} imagePosition={person.imagePosition} />)}</div></div></section>

    <section className="section"><div className="wrap"><div className="split-head"><div><p className="eyebrow">Insights</p><h2 className="display section-title">Original thinking for the new search surface.</h2></div><Link className="button button-ghost" href={blogListingHref}>See all insights <ArrowRight size={16} /></Link></div><div className="blog-card-grid">{latestInsights.map((post) => <BlogPostCard key={post._id} title={post.title} subtitle={post.author || post.category} href={blogHref(post.slug)} image={post.imageUrl} likes={post.likes} comments={post.comments} views={post.views} />)}</div></div></section>

    <section className="section"><div className="wrap"><div className="split-head"><div><p className="eyebrow">Questions, answered</p><h2 className="display section-title">Common questions about GEO.</h2></div></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <CTA />
  </LayoutFrame>;
}
