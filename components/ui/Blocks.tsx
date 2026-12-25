import Link from "next/link";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { formatDate } from "@/lib/content";
import type { NewsItem, Offering } from "@/lib/types";

export function SectionHead({ tag, title, text, link, light }: { tag: string; title: string; text?: string; link?: { href: string; label: string }; light?: boolean }) {
  return (
    <div className={`shead ${light ? "shead--light" : ""}`}>
      <div>
        <Reveal variant="fade">
          <p className={`tag ${light ? "tag--light" : ""}`}>{tag}</p>
        </Reveal>
        <SplitText text={title} />
      </div>
      {(text || link) && (
        <Reveal className="shead-side" delay={150}>
          {text && <p className="t-lead">{text}</p>}
          {link && (
            <Link href={link.href} className={`arrow ${light ? "arrow--light" : ""}`}>
              {link.label}
            </Link>
          )}
        </Reveal>
      )}
    </div>
  );
}

export function OfferingCard({ item, base, i = 0 }: { item: Offering; base: string; i?: number }) {
  return (
    <Reveal delay={(i % 3) * 80} className="ocard">
      <Link href={`${base}/${item.slug}`}>
        <span className="ocard-img">
          <img src={item.image} alt="" loading="lazy" />
          <span className="ocard-tag">{item.kicker}</span>
        </span>
        <span className="ocard-body">
          <span className="ocard-title">{item.title}</span>
          <span className="ocard-text">{item.summary}</span>
          <span className="arrow">Discover</span>
        </span>
      </Link>
    </Reveal>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="ncard">
      <Link href={`/news/${item.slug}`}>
        <span className="ncard-img">
          <img src={item.image} alt="" loading="lazy" />
        </span>
        <span className="ncard-meta">
          <span className="ncard-cat">{item.category}</span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
        </span>
        <span className="ncard-title">{item.title}</span>
      </Link>
    </article>
  );
}

export function CtaBand({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="cta">
      <div className="frame cta-inner">
        <Reveal className="cta-copy">
          <p className="tag tag--light">Get in touch</p>
          <SplitText text={title} />
          <p className="t-lead">{text}</p>
        </Reveal>
        <Link href={href} className="cta-btn">
          <span>{label}</span>
          <span className="cta-circle" aria-hidden>
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
