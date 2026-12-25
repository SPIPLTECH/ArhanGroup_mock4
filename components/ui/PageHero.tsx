import Link from "next/link";
import VideoBg from "@/components/VideoBg";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  image?: string;
  video?: string;
  crumbs?: { label: string; href: string }[];
};

export default function PageHero({ eyebrow, title, text, image, video, crumbs = [] }: Props) {
  return (
    <section className="phero">
      <div className="frame">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              <i aria-hidden>›</i>
              <Link href={c.href}>{c.label}</Link>
            </span>
          ))}
        </nav>
        <div className="phero-head">
          <div>
            <p className="tag">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          {text && <p className="phero-text">{text}</p>}
        </div>
        <div className="phero-media">
          {video ? <VideoBg name={video} /> : image ? <img src={image} alt="" /> : null}
          <span className="phero-ribbon" aria-hidden />
        </div>
      </div>
    </section>
  );
}
