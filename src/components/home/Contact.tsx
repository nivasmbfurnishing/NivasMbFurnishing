import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { ContactLink } from "@/components/ui/ContactLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Social";
import { Address } from "@/components/ui/Brand";
import { Enquiry } from "./Enquiry";

export function Contact() {
  return (
    <section className="contact space" id="contact" data-nav="contact">
      <div className="wrap">
        <div className="contact-columns">
          <div>
            <p className="eyebrow">Contact NIVAS</p>
            <h2>Let’s talk about<br /><em>your home.</em></h2>
            <p className="prose">Looking for a particular fabric or planning a whole room? Tell us what you have in mind.</p>
            <ContactLink to="whatsapp" className="button wine"><WhatsAppIcon /> Chat on WhatsApp <ArrowUpRight /></ContactLink>
            <div className="contact-methods">
              <ContactLink to="phone"><Phone /> {siteConfig.displayPhone}</ContactLink>
              <ContactLink to="instagram"><InstagramIcon /> @nivas.mbfurnishing</ContactLink>
            </div>
          </div>
          <div id="enquiry">
            <Enquiry />
            <noscript>
              <ContactLink to="whatsapp" className="ink-link">Make an enquiry on WhatsApp <ArrowUpRight /></ContactLink>
            </noscript>
          </div>
        </div>
        <div className="location" id="location">
          <div>
            <p className="eyebrow">Find us</p>
            <h3>Bistupur Market</h3>
            <Address />
            <p>Near Chhaganlal Dayaljee Jewellers</p>
            <ContactLink className="ink-link" to="maps"><MapPin /> Get Directions <ArrowUpRight /></ContactLink>
          </div>
          <iframe loading="lazy" src={siteConfig.mapEmbedUrl} title="Google Maps location of NIVAS by MB Furnishing, Bistupur Market"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
