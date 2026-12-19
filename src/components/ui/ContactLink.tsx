"use client";

import { siteConfig } from "@/config/site-config";
import { trackGtmEvent } from "@/lib/gtm";
import type { ReactNode } from "react";

const destinations = {
  whatsapp: { href: siteConfig.whatsappUrl, event: "whatsapp_click" },
  instagram: { href: siteConfig.instagramUrl, event: "instagram_click" },
  phone: { href: "tel:" + siteConfig.phone, event: "phone_click" },
  maps: { href: siteConfig.mapsUrl, event: "maps_directions_click" },
} as const;

export function ContactLink({ to, className, children }: {
  to: keyof typeof destinations;
  className?: string;
  children: ReactNode;
}) {
  const { href, event } = destinations[to];
  return (
    <a href={href} className={className}
      target={to === "phone" ? undefined : "_blank"} rel="noopener noreferrer"
      onClick={() => trackGtmEvent(event)}>
      {children}
    </a>
  );
}
