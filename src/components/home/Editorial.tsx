import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Social";
import { materials } from "@/data/collections";
import { ContactLink } from "@/components/ui/ContactLink";
import { Address, Logo } from "@/components/ui/Brand";

export function BrandStory() {
  return (
    <section id="story" data-nav="story" className="story wrap space">
      <figure className="story-photo">
        <Image src="/images/reading.webp" alt="Sunlight through sheer curtains beside a cane armchair with a patterned cushion and fringed throw"
          fill sizes="(max-width: 720px) 88vw, 39vw" />
      </figure>
      <div className="story-copy">
        <p className="eyebrow">Our Story</p>
        <h2>A Home Is More <br />Than <em>Four Walls.</em></h2>
        <p className="prose">It’s the chair you always reach for, the way the light comes through the curtains and the table everyone gathers around.</p>
        <p className="prose">NIVAS grew out of MB Furnishing in Jamshedpur. At our Bistupur showroom, we bring fabrics, furnishings and home décor together so you can see how they’ll live alongside one another.</p>
        <a className="ink-link" href="#showroom">Discover our showroom <ArrowUpRight /></a>
      </div>
    </section>
  );
}

export function MaterialExperience() {
  return (
    <section className="materials space" data-nav="collections">
      <div className="wrap">
        <p className="eyebrow">The material palette</p>
        <h2>Luxury You Can <em>Feel.</em></h2>
      </div>
      <div className="swatches">
        {materials.map(({ id, alt, title }) => (
          <figure key={id}>
            <div><Image src={"/images/" + id + ".webp"} alt={alt} fill sizes="(max-width: 720px) 45vw, 26vw" /></div>
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Showroom() {
  return (
    <section className="showroom wrap space" id="showroom" data-nav="contact">
      <div className="show-info">
        <p className="eyebrow">Bistupur, Jamshedpur</p>
        <h2>Experience NIVAS,<br /><em>In Person.</em></h2>
        <p className="prose">Bring a swatch, a photograph or an idea. Unfold the fabrics, compare colours in the light and find the pieces that feel right together.</p>
        <Address />
        <div className="actions">
          <ContactLink to="maps" className="button wine"><MapPin /> Get Directions</ContactLink>
          <ContactLink to="phone" className="ink-link">Call NIVAS <Phone /></ContactLink>
        </div>
        <a href="#enquiry" className="ink-link">Make an enquiry <ArrowUpRight /></a>
      </div>
      <div className="show-photos">
        <div><Image src="/images/showroom/interior.webp" alt="Seating and home accessories inside the NIVAS showroom in Bistupur" fill sizes="(max-width: 720px) 45vw, 24vw" /></div>
        <div><Image src="/images/showroom/displays.webp" alt="Vases, flowers and glassware on the NIVAS showroom floor" fill sizes="(max-width: 720px) 45vw, 22vw" /></div>
        <div><Image src="/images/collections/front.webp" alt="NIVAS by MB Furnishing signage and glass frontage in Bistupur Market" fill sizes="(max-width: 720px) 90vw, 48vw" /></div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="invitation space" data-nav="contact">
      <Logo />
      <h2>Make Room<br />for <em>Beautiful Living.</em></h2>
      <p>Discover furnishings that reflect your style, your story and the way you live.</p>
      <ContactLink to="whatsapp" className="button"><WhatsAppIcon /> Chat on WhatsApp <ArrowUpRight /></ContactLink>
    </section>
  );
}
