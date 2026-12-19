import Image from "next/image";
import { siteConfig } from "@/config/site-config";

export function Logo() {
  return (
    <Image src="/brand/nivas-logo-transparent.webp" alt={siteConfig.brandName}
      width={951} height={697} className="logo" loading="eager" unoptimized />
  );
}

export function Address() {
  const { street, city, state, postalCode } = siteConfig.location;
  return <address>{street}<br />{city}, {state} {postalCode}</address>;
}
