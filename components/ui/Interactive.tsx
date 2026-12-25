"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { poster, vid } from "@/lib/content";
import SlideVideos from "@/components/SlideVideos";
import type { NewsItem, Offering } from "@/lib/types";
import { NewsCard } from "./Blocks";

/* ---------------- Split hero with video pillars ---------------- */
type Pillar = { label: string; title: string; text: string; href: string; video: string };

export function HeroTabs({ pillars }: { pillars: Pillar[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % pillars.length), 8000);
    return () => clearTimeout(t);
  }, [i, pillars.length]);
  const p = pillars[i];
  return (
    <section className="hero">
      <div className="hero-panel">
        <div className="hero-copy" key={i}>
          <p className="tag tag--light">{p.label}</p>
          <h1 className="t-display">{p.title}</h1>
          <p className="hero-text">{p.text}</p>
          <Link href={p.href} className="btn btn--light">
            Discover more
          </Link>
        </div>
        <ol className="hero-tabs" role="tablist">
          {pillars.map((x, j) => (
            <li key={x.label}>
              <button role="tab" aria-selected={i === j} className={i === j ? "is-active" : ""} onClick={() => setI(j)}>
                <span className="hero-tab-no">0{j + 1}</span>
                <span>{x.label}</span>
                <span className="hero-tab-bar">
                  <span />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="hero-media">
        <SlideVideos names={pillars.map((x) => x.video)} active={i} />
        <span className="hero-count">
          <b>0{i + 1}</b> / 0{pillars.length}
        </span>
      </div>
    </section>
  );
}

/* ---------------- Sticky horizontal scroll ---------------- */
export function HScroll({ items, base, children }: { items: Offering[]; base: string; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [h, setH] = useState<number | undefined>(undefined);

  useEffect(() => {
    const measure = () => {
      if (!track.current || window.innerWidth < 900) {
        setH(undefined);
        return;
      }
      const dist = track.current.scrollWidth - window.innerWidth;
      setH(dist + window.innerHeight);
    };
    const onScroll = () => {
      if (!outer.current || !track.current || window.innerWidth < 900) return;
      const r = outer.current.getBoundingClientRect();
      const dist = track.current.scrollWidth - window.innerWidth;
      const progress = Math.min(Math.max(-r.top / (r.height - window.innerHeight), 0), 1);
      setX(-progress * dist);
    };
    measure();
    onScroll();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="hs" ref={outer} style={{ height: h }}>
      <div className="hs-sticky">
        <div className="hs-track" ref={track} style={{ transform: `translate3d(${x}px,0,0)` }}>
          <div className="hs-intro">{children}</div>
          {items.map((p, i) => (
            <Link key={p.slug} href={`${base}/${p.slug}`} className="hs-card">
              <img src={p.image} alt="" loading="lazy" />
              <span className="hs-shade" />
              <span className="hs-no">0{i + 1}</span>
              <span className="hs-body">
                <span className="tag tag--light">{p.kicker}</span>
                <span className="hs-title">{p.title}</span>
                <span className="hs-text">{p.summary}</span>
                <span className="arrow arrow--light">Discover</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Counter ---------------- */
export function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - start) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <div className="counter" ref={ref}>
      <span className="counter-n">{String(n).padStart(2, "0")}</span>
      <span className="counter-l">{label}</span>
    </div>
  );
}

/* ---------------- Pillar tabs (sustainability) ---------------- */
type Tab = { id: string; title: string; tagline: string; text: string; points: string[]; image: string };

export function PillarTabs({ tabs }: { tabs: Tab[] }) {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <div className="ptabs">
      <div className="ptabs-list" role="tablist">
        {tabs.map((x, j) => (
          <button key={x.id} role="tab" aria-selected={i === j} className={i === j ? "is-active" : ""} onClick={() => setI(j)}>
            <span>0{j + 1}</span>
            {x.title}
          </button>
        ))}
      </div>
      <div className="ptabs-panel" key={t.id}>
        <div className="ptabs-img">
          <img src={t.image} alt="" />
        </div>
        <div className="ptabs-body">
          <h3>{t.tagline}</h3>
          <p>{t.text}</p>
          <ul className="dots">
            {t.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Link href={`/sustainability#${t.id}`} className="arrow">
            Learn more
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------------- News carousel ---------------- */
export function NewsCarousel({ items }: { items: NewsItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: number) => ref.current?.scrollBy({ left: dir * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <div className="ncar">
      <div className="ncar-ctrl">
        <button onClick={() => go(-1)} aria-label="Previous">
          ←
        </button>
        <button onClick={() => go(1)} aria-label="Next">
          →
        </button>
      </div>
      <div className="ncar-track" ref={ref}>
        {items.map((n) => (
          <NewsCard key={n.slug} item={n} />
        ))}
      </div>
    </div>
  );
}

/* ---------------- Detail tabs ---------------- */
export function DetailTabs({ item }: { item: Offering }) {
  const tabs = ["Overview", "Capabilities", "Benefits", "Industries"] as const;
  const [t, setT] = useState<(typeof tabs)[number]>("Overview");
  return (
    <div className="dtabs">
      <div className="dtabs-list" role="tablist">
        {tabs.map((x) => (
          <button key={x} role="tab" aria-selected={t === x} className={t === x ? "is-active" : ""} onClick={() => setT(x)}>
            {x}
          </button>
        ))}
      </div>
      <div className="dtabs-panel" key={t} role="tabpanel">
        {t === "Overview" && (
          <div className="dt-overview">
            <p className="dt-lead">{item.summary}</p>
            <div>
              {item.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        )}
        {t === "Capabilities" && (
          <div className="dt-caps">
            {item.capabilities.map((c, i) => (
              <div key={c.title} className="dt-cap">
                <span>0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        )}
        {t === "Benefits" && (
          <ul className="dt-benefits">
            {item.benefits.map((b, i) => (
              <li key={b}>
                <span>0{i + 1}</span>
                {b}
              </li>
            ))}
          </ul>
        )}
        {t === "Industries" && (
          <div className="dt-inds">
            {item.industries.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Value accordion ---------------- */
type V = { no: string; title: string; tagline: string; text: string };
export function ValueAccordion({ values }: { values: V[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="vacc">
      {values.map((v, j) => (
        <button key={v.no} className={`vacc-item ${i === j ? "is-open" : ""}`} onMouseEnter={() => setI(j)} onClick={() => setI(j)} aria-expanded={i === j}>
          <span className="vacc-no">{v.no}</span>
          <span className="vacc-title">{v.title}</span>
          <span className="vacc-tag">{v.tagline}</span>
          <span className="vacc-body">{v.text}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------------- News filter ---------------- */
export function NewsBrowser({ items }: { items: NewsItem[] }) {
  const cats = ["All", ...new Set(items.map((n) => n.category))];
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? items : items.filter((n) => n.category === cat);
  return (
    <>
      <div className="seg" role="tablist">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "is-active" : ""} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {list.map((n) => (
          <NewsCard key={n.slug} item={n} />
        ))}
      </div>
    </>
  );
}
