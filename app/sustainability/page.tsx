import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import VideoBg from "@/components/VideoBg";
import PageHero from "@/components/ui/PageHero";
import { CtaBand, SectionHead } from "@/components/ui/Blocks";
import { innovations, sustainability } from "@/lib/content";

export const metadata: Metadata = { title: "Sustainability" };

export default function Sustainability() {
  return (
    <>
      <PageHero eyebrow="Sustainability" title={sustainability.headline} text={sustainability.intro} video="campus-aerial" crumbs={[{ label: "Sustainability", href: "/sustainability" }]} />

      <nav className="seg-nav" aria-label="On this page">
        <div className="frame">
          <div className="seg">
            {sustainability.pillars.map((p) => (
              <a key={p.id} href={`#${p.id}`}>
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {sustainability.pillars.map((p, i) => (
        <section key={p.id} id={p.id} className={`sec anchor ${i % 2 ? "sec--steel" : ""}`}>
          <div className="frame feature">
            <div className={`feature-media ${i % 2 ? "feature-media--right" : ""}`}>
              <VideoBg name={p.video} />
            </div>
            <Reveal className={`feature-card ${i % 2 ? "feature-card--left" : ""}`}>
              <p className="tag">
                0{i + 1} · {p.title}
              </p>
              <h2>{p.tagline}</h2>
              <p>{p.text}</p>
              <ul className="dots">
                {p.points.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="sec sec--dark">
        <div className="frame">
          <SectionHead tag="Enabling technologies" title="Innovation for the planet" light />
          <div className="tech-row">
            {innovations.map((x, i) => (
              <Link key={x.slug} href={`/innovation/${x.slug}`} className="tech">
                <span className="tech-no">0{i + 1}</span>
                <span className="tech-title">{x.title}</span>
                <span className="tech-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Make sustainable industry the standard." text="Partner with us on energy, water and clean-technology projects." href="/collaborate" label="Collaborate" />
    </>
  );
}
