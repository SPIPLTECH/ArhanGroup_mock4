import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec nf">
      <div className="frame">
        <p className="tag">404</p>
        <h1>Lost in orbit.</h1>
        <p className="muted">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn">
          Return home
        </Link>
      </div>
    </section>
  );
}
