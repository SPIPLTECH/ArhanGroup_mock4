import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CareersBoard from "@/components/CareersBoard";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/Blocks";
import { careersIntro } from "@/lib/content";

export const metadata: Metadata = { title: "Careers" };

export default function Careers() {
  return (
    <>
      <PageHero eyebrow="Careers" title={careersIntro.headline} text={careersIntro.text} video="engineers-floor" crumbs={[{ label: "Careers", href: "/careers" }]} />
      <section className="sec">
        <div className="frame perks">
          {careersIntro.perks.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="perk">
              <span className="perk-no">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="positions" className="sec sec--steel anchor flow">
        <div className="frame">
          <SectionHead tag="Positions" title="Current openings" text="Live roles served from our careers API — filter, search and apply in one place." />
          <CareersBoard />
        </div>
      </section>
      <section id="associate" className="sec anchor">
        <div className="frame collab-grid">
          <Reveal className="collab-info">
            <img src="/media/video/hmi-engineer.jpg" alt="" loading="lazy" />
            <div className="collab-copy">
              <p className="tag">Become an Associate</p>
              <h2>{careersIntro.associate.title}</h2>
              <p>{careersIntro.associate.text}</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="panel">
            <h3>Associate application</h3>
            <InquiryForm
              type="associate"
              fields={["phone", "company", "interest", "message"]}
              interestOptions={["Machine Tools & Automation", "Mechatronics", "Material Handling", "Semiconductor", "Innovation Technologies"]}
              messageLabel="Your background and expertise"
              submitLabel="Apply"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
