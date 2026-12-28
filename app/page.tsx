import Link from "next/link";
import Reveal from "@/components/Reveal";
import GlobeStory from "@/components/GlobeStory";
import VideoBg from "@/components/VideoBg";
import SplitText from "@/components/SplitText";
import GlobalNetwork from "@/components/GlobalNetwork";
import { CtaBand, SectionHead } from "@/components/ui/Blocks";
import { Counter, HeroTabs, HScroll, NewsCarousel, PillarTabs, ValueAccordion } from "@/components/ui/Interactive";
import { collaborate, company, founderMessage, globalReach, innovations, mission, news, products, sustainability, values, vision } from "@/lib/content";

const pillars = [
  { label: "Industry", title: "Connecting Technology.", text: "World-class Japanese manufacturing technologies that strengthen productivity, precision and global competitiveness.", href: "/products", video: "robot-cells" },
  { label: "Innovation", title: "Empowering Industry.", text: "Original technologies in water, functional coatings and photocatalysis — engineered for a better life.", href: "/innovation", video: "water-reactors" },
  { label: "Sustainability", title: "Enriching Lives.", text: "Technologies that protect the environment and support the well-being of all living beings.", href: "/sustainability", video: "green-facility" },
  { label: "Partnerships", title: "Shaping the Future.", text: "Connecting Japan, India and global entrepreneurs to create shared success.", href: "/collaborate", video: "train" },
];

export default function Home() {
  const latest = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <HeroTabs pillars={pillars} />

      <section className="sec intro">
        <div className="frame intro-grid">
          <Reveal>
            <p className="tag">{company.group}</p>
            <p className="intro-big">
              Rooted in Japanese engineering excellence and driven by innovation, we connect advanced technologies, global expertise and business
              opportunities to shape a better tomorrow.
            </p>
            <Link href="/about" className="arrow">
              Discover our identity
            </Link>
          </Reveal>
          <div className="counters">
            <Counter to={4} label="Product & solution domains" />
            <Counter to={5} label="Innovation platforms" />
            <Counter to={3} label="Collaboration networks" />
            <Counter to={2} label="Nations connected" />
          </div>
        </div>
      </section>

      <HScroll items={products} base="/products">
        <p className="tag">Products & Solutions</p>
        <h2>Precision. Automation. Intelligence.</h2>
        <p className="muted">Scroll to explore four domains engineered around your production goals.</p>
        <Link href="/products" className="arrow">
          All solutions
        </Link>
      </HScroll>

      <GlobeStory />

      <section className="sec global">
        <div className="frame global-grid">
          <div>
            <Reveal variant="fade">
              <p className="tag tag--light">{globalReach.eyebrow}</p>
            </Reveal>
            <SplitText text={globalReach.title} />
            <Reveal delay={150}>
              <p className="t-lead global-text">{globalReach.text}</p>
            </Reveal>
            <Reveal stagger className="global-points">
              {globalReach.points.map((p) => (
                <div key={p.key} className="global-point">
                  <span className="global-key">{p.key}</span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
          <GlobalNetwork className="global-map" />
        </div>
      </section>

      <section className="sec mvv">
        <VideoBg name="wafer" className="mvv-bg" />
        <div className="mvv-shade" />
        <div className="frame mvv-grid">
          {[
            { k: "Mission", d: mission },
            { k: "Vision", d: vision },
          ].map((x, i) => (
            <Reveal key={x.k} delay={i * 120} className="glass">
              <p className="tag tag--light">Our {x.k}</p>
              <h3>{x.d.title}</h3>
              <p>{x.d.paragraphs[0]}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="frame">
          <SectionHead tag="Innovation" title="Original technologies for a better life." link={{ href: "/innovation", label: "All innovation" }} />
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
        <div className="frame">
          <SectionHead tag="Sustainability" title={sustainability.headline} text={sustainability.intro} />
          <PillarTabs tabs={sustainability.pillars} />
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="frame founder-strip">
          <Reveal className="fs-mono">SR</Reveal>
          <Reveal delay={100}>
            <p className="tag tag--light">Message from the Founder</p>
            <blockquote>“{founderMessage.quote}”</blockquote>
            <p className="fs-by">
              {company.founder.name} · {company.founder.role}
            </p>
            <Link href="/about#founder" className="arrow arrow--light">
              Read the message
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="frame values-wrap">
          <SectionHead tag="Our Values" title="Our principles. Our strength. Our commitment." />
          <ValueAccordion values={values} />
        </div>
      </section>

      <section className="sec sec--steel">
        <div className="frame">
          <SectionHead tag="Collaborate with Us" title="Partnerships with trust." link={{ href: "/collaborate", label: "Collaborate" }} />
          <div className="grid-3">
            {collaborate.map((c, i) => (
              <Reveal key={c.id} delay={i * 80} className="ccard">
                <Link href={`/collaborate#${c.id}`}>
                  <img src={c.image} alt="" loading="lazy" />
                  <span className="ccard-body">
                    <span className="ccard-title">{c.title}</span>
                    <span className="ccard-text">{c.tagline}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="frame">
          <SectionHead tag="News & Corporate Update" title="Latest updates" link={{ href: "/news", label: "Newsroom" }} />
          <NewsCarousel items={latest} />
        </div>
      </section>

      <CtaBand title="Let's shape the future together." text="Talk to Arhan about technologies, partnerships or careers." href="/contact" label="Contact us" />
    </>
  );
}
