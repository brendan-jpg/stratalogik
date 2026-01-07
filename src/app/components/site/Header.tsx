import Image from "next/image";
import { Button } from "../ui/Button";
export function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        {/* Logo */}
        <div className="logo-wrap">
          <Image
            src="/stratalogik-logo.png"   // or .png
            alt="strataLOGIK"
            width={260}       // adjust to your logo
            height={120}
            priority
          />
        </div>

        {/* Optional CTA */}
        <Button variant="primary">Design my system</Button>
      </div>
    </header>
  );
}
