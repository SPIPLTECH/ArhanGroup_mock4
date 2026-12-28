import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import { NewsBrowser } from "@/components/ui/Interactive";
import { formatDate, news } from "@/lib/content";

export const metadata: Metadata = { title: "News & Corporate Update" };

export default function News() {
  const [lead, ...rest] = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero eyebrow="Newsroom" title="News & corporate update" image="/media/img/earth-globe.webp" crumbs={[{ label: "News", href: "/news" }]} />
      <section className="sec flow">
        <div className="frame">
          <Reveal className="lead-news">
            <Link href={`/news/${lead.slug}`}>
              <img src={lead.image} alt="" />
              <span className="lead-news-card">
                <span className="ncard-meta">
                  <span className="ncard-cat">{lead.category}</span>
                  <time dateTime={lead.date}>{formatDate(lead.date)}</time>
                </span>
                <span className="lead-news-title">{lead.title}</span>
                <span className="muted">{lead.excerpt}</span>
                <span className="arrow">Read story</span>
              </span>
            </Link>
          </Reveal>
          <NewsBrowser items={rest} />
        </div>
      </section>
    </>
  );
}
