import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/ui/PageHero";
import { collaborate } from "@/lib/content";

export const metadata: Metadata = { title: "Collaborate with Us" };

export default function Collaborate() {
  return (
    <>
      <PageHero
        eyebrow="Collaborate with Us"
        title="Partnerships with trust."
        text="We measure our success by the opportunities we build for partners and entrepreneurs."
        video="train"
        crumbs={[{ label: "Collaborate", href: "/collaborate" }]}
      />
      <nav className="seg-nav" aria-label="On this page">
        <div className="frame">
          <div className="seg">
            {collaborate.map((c) => (
              <a key={c.id} href={`#${c.id}`}>
                {c.title}
              </a>
            ))}
          </div>
        </div>
      </nav>
      {collaborate.map((c, i) => (
        <section key={c.id} id={c.id} className={`sec anchor ${i % 2 ? "sec--steel" : ""}`}>
          <div className="frame collab-grid">
            <Reveal className="collab-info">
              <img src={c.image} alt="" loading="lazy" />
              <div className="collab-copy">
                <p className="tag">Programme 0{i + 1}</p>
                <h2>{c.title}</h2>
                <p className="lead">{c.tagline}</p>
                <p>{c.text}</p>
                <ul className="dots">
                  {c.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100} className="panel">
              <h3>Apply — {c.title}</h3>
              <InquiryForm type={c.type} fields={["company", "phone", "country", "message"]} messageLabel="About you and your goals" submitLabel="Submit" />
            </Reveal>
          </div>
        </section>
      ))}
    </>
  );
}
