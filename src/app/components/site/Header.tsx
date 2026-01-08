import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/Button";

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        {/* Logo */}
        <div className="logo-wrap">
          <Image
            src="/strata-logo.png"
            alt="strataLOGIK"
            width={360}
            height={100}
            priority
          />
        </div>

        {/* Optional CTA */}
        <Link href="#lead">
          <Button variant="primary">Try V1</Button>
        </Link>
      </div>
    </header>
  );
}