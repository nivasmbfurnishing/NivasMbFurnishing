"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/Social";
import { useSwipe } from "@/components/ui/useSwipe";
import { collectionImage } from "@/data/collections";
import { chapters, collection, products, textures } from "./house/chapters";
import { useHouseTimeline } from "./house/useHouseTimeline";
import s from "./house/house.module.css";

type Preview = { id: string; title: string; detail: string; src: string; alt: string };

export function LifestyleGallery() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<Preview>();
  const { active, go } = useHouseTimeline(root);
  const swipe = useSwipe(step => go(active + step));

  function inspect(item: Preview) {
    setPreview(item);
    dialog.current?.showModal();
  }

  return (
    <section ref={root} id="gallery" data-nav="collections" className={s.house} aria-label="The House of NIVAS"
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || dialog.current?.open) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          go(active + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}>
      <div className={s.stage} {...swipe}>
        <a className={s.skip} href="#collections">Skip to collections <ArrowDown /></a>
        <div className={s.intro}>
          <p className={s.signature}>The House of Nivas</p>
          <h2>The Art of<br /><em>Beautiful Living.</em></h2>
          <button type="button" onClick={() => go(0)} className={s.unveil}>
            <span><ArrowDown /></span>Scroll to unveil
          </button>
        </div>
        {chapters.map((room, i) => (
          <article key={room.photo} className={s.chapter} data-room={i} aria-label={room.name}>
            <div className={s.photo}>
              <div className={s.crop}>
                <Image src={"/images/" + room.photo + ".webp"} alt={room.alt} fill unoptimized />
                {i === 1 && products.map(({ category, x, y, detail }) => {
                  const item = collection(category);
                  return (
                    <button key={category} type="button" className={s.spot} style={{ left: x + "%", top: y + "%" }}
                      aria-label={"View " + item.title} aria-haspopup="dialog"
                      onClick={() => inspect({ id: category, title: item.title, detail, src: collectionImage(item), alt: item.alt })}>
                      <Plus /><span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
              {i === 0 && <div className={s.cloth} aria-hidden="true">
                <div className={s.panel} /><div className={s.panel} />
                <canvas />
              </div>}
            </div>
            {i === 2 && <>
              <figure className={s.plate}><Image src="/images/tableware.webp" fill sizes="(max-width: 760px) 28vw, 17vw" alt={collection("tableware").alt} /></figure>
              <figure className={s.napkin}><Image src="/images/house/napkin.webp" fill sizes="(max-width: 760px) 21vw, 13vw" alt="Blue stitching and a hammered brass ring on a folded linen napkin" /></figure>
            </>}
            <div className={s.copy}>
              <p className={s.signature}>The House of Nivas</p>
              <h3><span><span>{room.title}</span></span>{" "}<span><em>{room.italic}</em></span></h3>
              <p className={s.description}>{room.description}</p>
              <a href={collection(room.category).href} className={"ink-link " + s.cta}>{room.link} <ArrowUpRight /></a>
              {i === 3 && <div className={s.textures} role="group" aria-label="Explore fabric textures">
                {textures.map(({ name, image, detail }) => (
                  <button key={image} type="button" aria-label={"View " + name} aria-haspopup="dialog"
                    onClick={() => inspect({ id: "upholstery", title: name, detail, src: "/images/" + image + ".webp", alt: name })}>
                    <Image src={"/images/" + image + ".webp"} width={36} height={36} alt="" />
                  </button>
                ))}
                <span>Fabric details</span>
              </div>}
            </div>
          </article>
        ))}
        <div className={s.wipe} aria-hidden="true" />
        <nav className={s.navigation} aria-label="Interior chapters">
          <div className={s.counter} aria-live="polite" aria-atomic="true">
            <span key={active}>0{active + 1}</span> / 04
            <small>{chapters[active].name}</small>
          </div>
          <div className={s.thumbs}>
            {chapters.map(({ photo, name }, i) => (
              <button type="button" key={photo} aria-current={active === i ? "step" : undefined}
                aria-label={"Chapter " + (i + 1) + ", " + name} onClick={() => go(i)}>
                <Image fill src={"/images/" + photo + ".webp"} alt="" sizes="112px" />
                <i />
              </button>
            ))}
          </div>
          <div className={s.controls}>
            <button className="circle" type="button" aria-label={active ? "Previous chapter" : "Close curtains"} onClick={() => go(active - 1)}><ArrowLeft /></button>
            <button className="circle" type="button" aria-label={active === 3 ? "Continue to collections" : "Next chapter"} onClick={() => go(active + 1)}><ArrowRight /></button>
          </div>
        </nav>
      </div>
      <dialog ref={dialog} className={s.preview} aria-labelledby="detail-title"
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        {preview && <div>
          <button type="button" aria-label="Close preview" className="circle" onClick={() => dialog.current?.close()}><X /></button>
          <figure><Image key={preview.src} src={preview.src} alt={preview.alt} fill sizes="460px" /></figure>
          <div>
            <p className={s.signature}>{collection(preview.id).label}</p>
            <h3 id="detail-title">{preview.title}</h3>
            <p>{preview.detail}</p>
            <a className="ink-link" href={collection(preview.id).href}>Explore collection <ArrowUpRight /></a>
            <ContactLink to="whatsapp" message={"Hello NIVAS, I liked the " + preview.title + " in The House of NIVAS. Could you share the available options?"}>
              <WhatsAppIcon /> Enquire on WhatsApp
            </ContactLink>
          </div>
        </div>}
      </dialog>
    </section>
  );
}
