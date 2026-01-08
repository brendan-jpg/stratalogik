import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/Button";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="logo-link" aria-label="strataLOGIK home">
          <span className="logo-wrap">
            <Image
              src="/strata-logo.png"
              alt="strataLOGIK"
              width={360}
              height={100}
              priority
              className="logo-img"
              sizes="(max-width: 640px) 180px, (max-width: 1024px) 220px, 260px"
            />
          </span>
        </Link>

        <Link href="#lead">
          <Button variant="primary">Try V1</Button>
        </Link>
      </div>
    </header>
  );
}
