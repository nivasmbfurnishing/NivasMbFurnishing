import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { campaign } from "@/config/campaign";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/Social";

export function CampaignBanner() {
  if (!campaign.enabled) return null;
  return (
    <section id="campaign" data-nav="home" className="campaign" aria-labelledby="campaign-title">
      <div className="campaign-art">
        <Image src={campaign.image} alt={campaign.alt} fill sizes="(max-width: 720px) 170vw, 100vw" />
      </div>
      <div className="campaign-frame" aria-hidden="true" />
      <div className="campaign-copy">
        <p className="eyebrow"><span aria-hidden="true" />{campaign.eyebrow}</p>
        <h2 id="campaign-title">{campaign.title} <em>{campaign.accent}</em></h2>
        <p className="campaign-description">{campaign.description}</p>
        <div className="actions">
          <a href={campaign.href} className="button">{campaign.button} <ArrowUpRight /></a>
          {campaign.whatsappLabel && (
            <ContactLink to="whatsapp" className="ink-link"><WhatsAppIcon /> {campaign.whatsappLabel}</ContactLink>
          )}
        </div>
      </div>
    </section>
  );
}
