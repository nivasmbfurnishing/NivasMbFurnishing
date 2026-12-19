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
            <a href="#home"><Logo /></a>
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
            {navigation.map(({ id, label }) => <a key={id} href={"#" + id}>{label}</a>)}
          </nav>
          <nav aria-label="Collections">
            <h2>Collections</h2>
            {collections.map(({ id, title }) => <a key={id} href={"#collection-" + id}>{title}</a>)}
          </nav>
          <div className="footer-visit">
            <h2>Visit the showroom</h2>
            <Address />
            <ContactLink to="phone"><Phone />{siteConfig.displayPhone}</ContactLink>
            <ContactLink to="maps"><MapPin />Get directions</ContactLink>
            <a href="#enquiry">Make an enquiry <ArrowUpRight /></a>
          </div>
        </div>
        <div className="colophon">
          <p>© 2026 {siteConfig.brandName}</p>
          <a href="#home">Back to top <ArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
