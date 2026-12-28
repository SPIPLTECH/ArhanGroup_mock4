import Link from "next/link";
import { company, nav } from "@/lib/content";
import InquiryForm from "@/components/InquiryForm";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="frame">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Link href="/" className="logo">
              <img src="/media/logo-mark.png" alt="" />
              <span className="logo-word">
                ARHAN <em>Technologies</em>
              </span>
            </Link>
            <p>{company.philosophy}</p>
          </div>
          <div className="ftr-news">
            <p className="tag">Newsletter</p>
            <p className="ftr-news-title">Corporate updates in your inbox.</p>
            <InquiryForm type="newsletter" inline submitLabel="Subscribe" />
          </div>
        </div>
        <div className="ftr-links">
          {nav.map((n) => (
            <div key={n.href}>
              <Link href={n.href} className="ftr-head">
                {n.label}
              </Link>
              {n.children?.map((c) => (
                <Link key={c.href} href={c.href}>
                  {c.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="ftr-bar">
          <span>
            © {new Date().getFullYear()} {company.group}. {company.tagline}
          </span>
          <span className="ftr-bar-links">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            <Link href="/contact">Contact</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/admin">Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
