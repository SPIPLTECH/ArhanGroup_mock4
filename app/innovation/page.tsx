import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import { CtaBand, OfferingCard, SectionHead } from "@/components/ui/Blocks";
import { innovations } from "@/lib/content";

export const metadata: Metadata = { title: "Innovation" };

export default function Innovation() {
  return (
    <>
      <PageHero
        eyebrow="Innovation"
        title="Original technologies for a better world."
        text="Technologies that enhance quality of life, protect the environment and support the well-being of all living beings."
        video="water-reactors"
        crumbs={[{ label: "Innovation", href: "/innovation" }]}
      />
      <section className="sec">
        <div className="frame">
          <SectionHead tag="Platforms" title="Five innovation platforms" text="Built on Japanese research and adapted for Indian industries and communities." />
          <div className="igrid">
            {innovations.map((x, i) => (
              <Reveal key={x.slug} delay={(i % 3) * 80} className={`icell icell--${i}`}>
                <Link href={`/innovation/${x.slug}`}>
                  <img src={x.image} alt="" loading="lazy" />
                  <span className="icell-body">
                    <span className="icell-kicker">{x.kicker}</span>
                    <span className="icell-title">{x.title}</span>
                  </span>
                  <span className="icell-plus" aria-hidden>
                    +
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="sec sec--steel">
        <div className="frame grid-3">
          {innovations.map((p, i) => (
            <OfferingCard key={p.slug} item={p} base="/innovation" i={i} />
          ))}
        </div>
      </section>
      <CtaBand title="Pilot an Arhan technology." text="Trial water, coating or photocatalyst technologies at your site." href="/contact" label="Start a pilot" />
    </>
  );
}
