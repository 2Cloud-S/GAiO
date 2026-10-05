import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { Globe } from "@/components/ui/globe";
import { siteEmails } from "@/lib/site";

export function LayoutFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
      <div className="footer-landscape">
        <Image
          src="/images/swat-valley-footer.png"
          alt="Illustrated panorama of the Swat Valley, with the river, mountain slopes, pine trees, and a distant town"
          fill
          sizes="100vw"
        />
      </div>
    </div>
  );
}

export function PageHero({ eyebrow, title, copy, action = true }: { eyebrow: string; title: string; copy: string; action?: boolean }) {
  return (
    <section className="page-hero">
      <div className="wrap section-intro">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display headline">{title}</h1>
        <p className="lede">{copy}</p>
        {action && (
          <Link className="btn btn-neutral button button-signal" href="/assessment">
            Try the assessment demo <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-panel">
          <div className="cta-globe" aria-hidden="true">
            <Globe className="cta-globe-visual" />
          </div>
          <div className="cta-copy">
            <p className="eyebrow">A clear place to start</p>
            <h2 className="display section-title">Explore the questions behind a GEO roadmap.</h2>
            <p className="lede">Preview the three questions we use to understand your website, audience, and AI search goals. This demo does not submit or save the information you enter.</p>
            <div className="hero-actions">
              <Link className="btn btn-neutral button button-signal" href="/assessment">Try the assessment demo <ArrowRight size={16} /></Link>
              <Link className="btn btn-ghost button button-ghost" href="/book">Book a strategy call</Link>
            </div>
            <p className="cta-contact">
              Or email{" "}
              <a href={`mailto:${siteEmails.connect}`} aria-label={`Connect at ${siteEmails.connect}`}>{siteEmails.connect}</a>
              {" "}or{" "}
              <a href={`mailto:${siteEmails.support}`} aria-label={`Support at ${siteEmails.support}`}>{siteEmails.support}</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
