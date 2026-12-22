"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useSwipe } from "@/components/ui/useSwipe";
import type { Study } from "@/content/collection-studies";

export function Gallery({ styles }: { styles: Study[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState(false);
  const current = styles[index];
  const move = (step: number) => setIndex(i => (i + step + styles.length) % styles.length);
  const swipe = useSwipe(move);
  return (
    <>
      <div className="study-grid">
        {styles.map(({ image, title, alt, showroom }, i) => (
          <button type="button" key={image} aria-haspopup="dialog" aria-label={"Enlarge " + title}
            onClick={() => { setIndex(i); setOpen(true); dialog.current?.showModal(); }}>
            <span className="study-photo">
              <Image src={"/images/" + image + ".webp"} alt={alt} fill sizes="auto, (max-width:720px) 88vw, 42vw" />
              <Maximize2 />
            </span>
            <span className="study-label">{title}</span>
            <span className="study-origin">{showroom ? "NIVAS showroom" : "Styling concept"}</span>
          </button>
        ))}
      </div>
      <dialog aria-label="Collection photographs" className="study-viewer" ref={dialog} onClose={() => { setOpen(false); setDetail(false); }}
        onKeyDown={e => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}>
        <div className="study-tools">
          <button type="button" className="circle" aria-label="Close viewer" onClick={() => dialog.current?.close()}><X /></button>
          <button type="button" className="circle" aria-label="Detail view" aria-pressed={detail} onClick={() => setDetail(!detail)}>
            {detail ? <ZoomOut /> : <ZoomIn />}
          </button>
        </div>
        <div className="study-large" data-detail={detail} {...swipe}>
          {open && <Image key={current.image} src={"/images/" + current.image + ".webp"} alt={current.alt} fill sizes={detail ? "max(100vw, 120svh)" : "92vw"} loading="eager" />}
        </div>
        <div className="study-choices" role="group" aria-label="Choose a photograph">
          {styles.map((style, i) => (
            <button key={style.image} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
              {style.title}
            </button>
          ))}
        </div>
        <div className="study-controls">
          <button type="button" className="circle" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{current.title}<small>{index + 1} / {styles.length} · {current.showroom ? "NIVAS showroom" : "Styling concept"}</small></span>
          <button type="button" className="circle" aria-label="Next photograph" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </>
  );
}
