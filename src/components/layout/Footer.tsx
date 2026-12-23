import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { navigation, siteConfig } from "@/config/site-config";
import { collections } from "@/data/collections";
import { Address, Logo } from "@/components/ui/Brand";
import { ContactLink } from "@/components/ui/ContactLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Social";

export function Footer() {
  return (
    <footer data-nav="contact">
      <div className="wrap">
        <div className="footer-columns">
          <div className="footer-identity">
            <Link href="/#home"><Logo /></Link>
            <p>Home furnishings &amp; décor<br />in Jamshedpur.</p>
            <div className="social-links">
              <ContactLink to="instagram"><InstagramIcon /><span className="sr-only">Instagram</span></ContactLink>
              <ContactLink to="whatsapp"><WhatsAppIcon /><span className="sr-only">WhatsApp</span></ContactLink>
              <ContactLink to="phone"><Phone /><span className="sr-only">Phone</span></ContactLink>
              <ContactLink to="maps"><MapPin /><span className="sr-only">Google Maps</span></ContactLink>
            </div>
          </div>
          <nav aria-label="Footer">
            <h2>Discover</h2>
            {navigation.map(({ id, label, href }) => <Link key={id} href={href}>{label}</Link>)}
            <Link href="/#gallery">Gallery</Link>
            <Link href="/#brands">Brands</Link>
          </nav>
          <nav aria-label="Collections">
            <h2>Collections</h2>
            {collections.map(({ id, title, href }) => <Link key={id} href={href ?? "/#collection-" + id}>{title}</Link>)}
          </nav>
          <div className="footer-visit">
            <h2>Visit the showroom</h2>
            <Address />
            <p>Daily {siteConfig.hours.opens}–{siteConfig.hours.closes}</p>
            <ContactLink to="phone"><Phone />{siteConfig.displayPhone}</ContactLink>
            <ContactLink to="maps"><MapPin />Get directions</ContactLink>
            <Link href="/#enquiry">Make an enquiry <ArrowUpRight /></Link>
          </div>
        </div>
        <div className="colophon">
          <p>© 2026 {siteConfig.brandName}</p>
          <div className="colophon-right">
            <a href="#main">Back to top <ArrowUp /></a>
            <p className="colophon-credit">
              Designed and developed by{" "}
              <a
                href="https://www.ignitexsolution.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ignitex Solution
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
