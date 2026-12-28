import type { Metadata } from "next";
import EarthStory from "@/components/EarthStory";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/ui/PageHero";
import { CtaBand, SectionHead } from "@/components/ui/Blocks";
import { ValueAccordion } from "@/components/ui/Interactive";
import { commitment, company, founderMessage, identity, mission, story, values, valuesIntro, vision } from "@/lib/content";

export const metadata: Metadata = { title: "About Arhan" };

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Arhan" title={company.identityLine} text={company.tagline} video="megacity" crumbs={[{ label: "About Arhan", href: "/about" }]} />

      <nav className="seg-nav" aria-label="On this page">
        <div className="frame">
          <div className="seg">
            <a href="#identity">Our Identity</a>
            <a href="#values">Vision, Mission &amp; Values</a>
            <a href="#founder">Message from Founder</a>
            <a href="#story">Our Story</a>
          </div>
        </div>
      </nav>

      <section id="identity" className="sec anchor">
        <div className="frame two">
          <Reveal>
            <p className="tag">Our Identity</p>
            <h2>{identity.title}</h2>
          </Reveal>
          <Reveal delay={100} className="prose">
            {identity.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <EarthStory />

      <section id="values" className="sec sec--steel anchor">
        <div className="frame">
          <div className="mv">
            {[
              { k: "Our Mission", d: mission, img: "/media/img/cnc-lathe.webp" },
              { k: "Our Vision", d: vision, img: "/media/img/earth-globe.webp" },
            ].map((x, i) => (
              <Reveal key={x.k} delay={i * 100} className="mv-card">
                <img src={x.img} alt="" loading="lazy" />
                <div className="mv-body">
                  <p className="tag">{x.k}</p>
                  <h3>{x.d.title}</h3>
                  {x.d.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="frame">
          <SectionHead tag="Our Values" title={valuesIntro} />
          <ValueAccordion values={values} />
        </div>
      </section>

      <section className="sec sec--steel">
        <div className="frame">
          <Reveal className="commit">
            <p className="tag">Our Commitment</p>
            <h3>{commitment.title}</h3>
            <p>{commitment.text}</p>
          </Reveal>
        </div>
      </section>

      <section id="founder" className="sec anchor flow">
        <div className="frame founder">
          <Reveal className="founder-card">
            <div className="fs-mono">SR</div>
            <p className="founder-name">{company.founder.name}</p>
            <p className="muted">{company.founder.role}</p>
          </Reveal>
          <Reveal delay={100} className="prose">
            <p className="tag">Message from the Founder &amp; President</p>
            <blockquote className="founder-quote">“{founderMessage.quote}”</blockquote>
            {founderMessage.paragraphs.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="story" className="sec sec--dark anchor">
        <div className="frame">
          <SectionHead tag="Our Story" title="The journey so far" light />
          <div className="orbit-line">
            {story.map((m, i) => (
              <Reveal key={m.title} delay={i * 70} className="ol-step">
                <span className="ol-dot" />
                <span className="ol-phase">
                  0{i + 1} · {m.year}
                </span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Shape the future with us." text="Partner with Arhan, join our team, or start a conversation." href="/collaborate" label="Collaborate" />
    </>
  );
}
