import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCarousel } from "@/components/ui/Interactive";
import { findNews, formatDate, news } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findNews((await params).slug);
  return item ? { title: item.title, description: item.excerpt } : {};
}

export default async function NewsArticle({ params }: Props) {
  const item = findNews((await params).slug);
  if (!item) notFound();
  const more = news.filter((n) => n.slug !== item.slug);
  return (
    <>
      <article className="article">
        <div className="frame">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i aria-hidden>›</i>
            <Link href="/news">News</Link>
          </nav>
          <div className="article-head">
            <span className="ncard-meta">
              <span className="ncard-cat">{item.category}</span>
              <time dateTime={item.date}>{formatDate(item.date)}</time>
            </span>
            <h1>{item.title}</h1>
            <p className="lead">{item.excerpt}</p>
          </div>
          <img className="article-img" src={item.image} alt="" />
          <div className="article-body">
            {item.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link href="/news" className="arrow">
              Back to newsroom
            </Link>
          </div>
        </div>
      </article>
      <section className="sec sec--steel">
        <div className="frame">
          <h2 className="mb">More updates</h2>
          <NewsCarousel items={more} />
        </div>
      </section>
    </>
  );
}
