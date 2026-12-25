import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/ui/PageHero";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="How can we help?" text="Technologies, partnerships, careers or media — reach the right Arhan team." image="/media/img/earth.webp" crumbs={[{ label: "Contact", href: "/contact" }]} />
      <section className="sec">
        <div className="frame collab-grid">
          <Reveal className="offices">
            {company.offices.map((o) => (
              <div key={o.city} className="office">
                <p className="tag">{o.label}</p>
                <h3>{o.city}</h3>
                {o.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
            <div className="office office--accent">
              <p className="tag tag--light">Direct</p>
              <p>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </p>
              <p>{company.phone}</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="panel">
            <h3>Send us a message</h3>
            <InquiryForm
              type="contact"
              fields={["phone", "company", "country", "interest", "message"]}
              interestOptions={["Products & Solutions", "Innovation Technologies", "Sustainability", "Partnership", "Careers", "Media", "Other"]}
              submitLabel="Send message"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
