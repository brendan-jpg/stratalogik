import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="footer-left">
                  <Link href="/" className="logo-link" aria-label="strataLOGIK home">
          <span className="logo-wrap">
            <Image
              src="/strata-logo.png"
              alt="strataLOGIK"
              width={180}
              height={50}
              priority
              className="logo-img"
              sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
            />
          </span>
        </Link>
          <p className="muted small">
Your Business. Your Logik.
          </p>
        </div>

        <div className="footer-right">
          <nav className="footer-nav accent">
            <a href="#lead">Get V1</a>
            <a href="mailto:brendan@stratalogik.com" className="accent">Email</a>
          </nav>

          <p className="muted small">
            © {new Date().getFullYear()} strataLOGIK
          </p>
        </div>
      </div>
    </footer>
  );
}
