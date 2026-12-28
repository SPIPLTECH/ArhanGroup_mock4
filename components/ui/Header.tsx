"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { collaborate, innovations, nav, products, sustainability } from "@/lib/content";

const images: Record<string, string> = {
  ...Object.fromEntries(products.map((p) => [`/products/${p.slug}`, p.image])),
  ...Object.fromEntries(innovations.map((p) => [`/innovation/${p.slug}`, p.image])),
  ...Object.fromEntries(sustainability.pillars.map((p) => [`/sustainability#${p.id}`, p.image])),
  ...Object.fromEntries(collaborate.map((c) => [`/collaborate#${c.id}`, c.image])),
  "/about#identity": "/media/img/robot-cell.webp",
  "/about#values": "/media/img/green-campus.webp",
  "/about#founder": "/media/img/research-lab.webp",
  "/about#story": "/media/img/green-factory.webp",
  "/careers#positions": "/media/video/engineers-floor.jpg",
  "/careers#associate": "/media/video/hmi-engineer.jpg",
};

export default function Header() {
  const pathname = usePathname();
  const [active, setActive] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const dark = pathname === "/" && !scrolled && active === null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActive(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const item = active !== null ? nav[active] : null;

  return (
    <header className={`hdr ${dark ? "hdr--dark" : ""} ${scrolled ? "hdr--scrolled" : ""}`} onMouseLeave={() => setActive(null)}>
      <div className="frame hdr-bar">
        <Link href="/" className="logo" aria-label="Arhan Technologies — home">
          <img src="/media/logo-mark.png" alt="" />
          <span className="logo-word">
            ARHAN <em>Technologies</em>
          </span>
        </Link>
        <nav className="hdr-nav" aria-label="Primary">
          {nav.map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              className={`${pathname.startsWith(n.href) ? "is-current" : ""} ${active === i ? "is-hover" : ""}`}
              onMouseEnter={() => setActive(n.children ? i : null)}
              onFocus={() => setActive(n.children ? i : null)}
            >
              {n.label}
              {n.children && <span className="caret" aria-hidden />}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hdr-cta">
          <span>Contact us</span>
        </Link>
        <button className="hdr-burger" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mega ${item?.children ? "is-open" : ""}`}>
        {item?.children && (
          <div className="frame mega-inner" key={item.href}>
            <div className="mega-side">
              <p className="tag">{item.label}</p>
              <p className="mega-title">Explore {item.label.toLowerCase()}</p>
              <Link href={item.href} className="arrow">
                Overview
              </Link>
            </div>
            <div className="mega-cards">
              {item.children.map((c, i) => (
                <Link key={c.href} href={c.href} className="mcard" style={{ animationDelay: `${i * 50}ms` }}>
                  <span className="mcard-img">
                    <img src={images[c.href] ?? "/media/img/earth.webp"} alt="" />
                  </span>
                  <strong>{c.label}</strong>
                  {c.text && <small>{c.text}</small>}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={`mnav ${mobile ? "is-open" : ""}`}>
        {nav.map((n, i) => (
          <div key={n.href} className="mnav-group" style={{ transitionDelay: mobile ? `${i * 40}ms` : "0ms" }}>
            <Link href={n.href} className="mnav-main">
              <span>0{i + 1}</span> {n.label}
            </Link>
            {n.children?.map((c) => (
              <Link key={c.href} href={c.href} className="mnav-sub">
                {c.label}
              </Link>
            ))}
          </div>
        ))}
        <Link href="/contact" className="btn">
          Contact us
        </Link>
      </div>
    </header>
  );
}
