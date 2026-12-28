import Link from "next/link";
import Reveal from "@/components/Reveal";
import ClipStrip from "@/components/ClipStrip";
import VideoBg from "@/components/VideoBg";
import InquiryForm from "@/components/InquiryForm";
import type { Offering } from "@/lib/types";
import PageHero from "./PageHero";
import { OfferingCard, SectionHead } from "./Blocks";
import { DetailTabs } from "./Interactive";

type Props = { item: Offering; siblings: Offering[]; base: string; section: string };

export default function OfferingDetail({ item, siblings, base, section }: Props) {
  const related = siblings.filter((s) => s.slug !== item.slug).slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={item.kicker}
        title={item.title}
        text={item.tagline}
        video={item.video}
        crumbs={[
          { label: section, href: base },
          { label: item.title, href: `${base}/${item.slug}` },
        ]}
      />

      <section className="sec">
        <div className="frame">
          <DetailTabs item={item} />
        </div>
      </section>

      {item.clips && (
        <section className="sec">
          <div className="frame">
            <SectionHead tag="In action" title={`${item.title} at work.`} />
            <ClipStrip item={item} />
          </div>
        </section>
      )}

      <section className="sec sec--steel">
        <div className="frame mosaic">
          <Reveal className="mosaic-a">
            <img src={item.image} alt="" loading="lazy" />
          </Reveal>
          {item.gallery.map((g, i) => (
            <Reveal key={g} delay={i * 80} className={`mosaic-${["b", "c", "d"][i]}`}>
              <img src={g} alt="" loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="frame consult">
          <div className="consult-media">
            <VideoBg name={item.video} />
            <div className="consult-over">
              <p className="tag tag--light">Talk to an expert</p>
              <h2>Bring {item.title} to your operations.</h2>
            </div>
          </div>
          <Reveal className="consult-form">
            <InquiryForm type="contact" fields={["company", "phone", "message"]} submitLabel="Request consultation" />
          </Reveal>
        </div>
      </section>

      <section className="sec sec--steel">
        <div className="frame">
          <div className="row-between">
            <h2>Related {section.toLowerCase()}</h2>
            <Link href={base} className="arrow">
              View all
            </Link>
          </div>
          <div className="grid-3">
            {related.map((r, i) => (
              <OfferingCard key={r.slug} item={r} base={base} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
