import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { CtaBand, OfferingCard } from "@/components/ui/Blocks";
import { HScroll } from "@/components/ui/Interactive";
import { products } from "@/lib/content";

export const metadata: Metadata = { title: "Products & Solutions" };

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products & Solutions"
        title="Precision. Automation. Intelligence."
        text="World-class Japanese manufacturing technologies and process expertise for Indian industries."
        video="gear-cell"
        crumbs={[{ label: "Products & Solutions", href: "/products" }]}
      />
      <HScroll items={products} base="/products">
        <p className="tag">Portfolio</p>
        <h2>Four domains. One integrated partner.</h2>
        <p className="muted">From a single machine to a fully connected factory.</p>
        <Link href="/contact" className="arrow">
          Talk to an engineer
        </Link>
      </HScroll>
      <section className="sec sec--steel">
        <div className="frame grid-2">
          {products.map((p, i) => (
            <OfferingCard key={p.slug} item={p} base="/products" i={i} />
          ))}
        </div>
      </section>
      <CtaBand title="Not sure where to start?" text="Our engineers will study your process and recommend the right solution." href="/contact" label="Talk to us" />
    </>
  );
}
