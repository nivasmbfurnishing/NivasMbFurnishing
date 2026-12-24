"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { reels } from "@/data/reels";
import { siteConfig } from "@/config/site-config";
import { Arrows } from "@/components/ui/Arrows";
import { useSwipe } from "@/components/ui/useSwipe";
import { ContactLink } from "@/components/ui/ContactLink";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Social";

export type Selection = { index: number; video: HTMLVideoElement; bounds: DOMRect };

function offset(frame: HTMLElement, to: DOMRect) {
  const rect = frame.getBoundingClientRect();
  return {
    x: to.left - rect.left + (to.width - rect.width) / 2,
    y: to.top - rect.top + (to.height - rect.height) / 2,
    scale: to.width / rect.width,
  };
}

export default function ReelViewer({ selected, close, move }: {
  selected: Selection; close: () => void; move: (step: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const initialBounds = useRef(selected.bounds);
  const closing = useRef(false);
  const [audible, setAudible] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const reel = reels[selected.index];
  const swipe = useSwipe(move);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const surface = frame.current!;
    modal.showModal();
    document.dispatchEvent(new Event("nivas:viewer"));
    const ctx = gsap.context(() => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(surface, { ...offset(surface, initialBounds.current), duration: .62, ease: "power3.inOut" });
      gsap.from(modal.querySelector(".viewer-info"), { opacity: 0, y: 14, duration: .38, delay: .24 });
    });
    return () => {
      ctx.revert();
      modal.close();
      document.dispatchEvent(new Event("nivas:viewer"));
    };
  }, []);

  useLayoutEffect(() => {
    const player = video.current!;
    const origin = selected.video;
    if (!player.hasAttribute("src")) player.src = reels[selected.index].original;
    player.muted = true;
    player.currentTime = origin.currentTime;
    let resume = true;
    function sync() {
      if (document.hidden) {
        resume = !player.paused;
        player.pause();
      } else if (resume) void player.play().catch(() => {});
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      player.pause();
      if (player.readyState >= 1) {
        if (!origin.src) origin.src = reels[selected.index].src;
        origin.currentTime = player.currentTime;
      }
      player.removeAttribute("src");
      player.load();
    };
  }, [selected]);

  function toggleSound() {
    const player = video.current!;
    player.muted = !player.muted;
    setAudible(player.muted ? null : reel.id);
    if (!player.muted && player.paused) void player.play().catch(() => setPlaying(false));
  }

  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    video.current?.pause();
    const surface = frame.current!;
    const modal = dialog.current!;
    function finish() {
      modal.close();
      close();
    }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    gsap.killTweensOf(surface);
    gsap.set(surface, { clearProps: "transform" });
    modal.dataset.closing = "true";
    gsap.to(surface, { ...offset(surface, selected.video.getBoundingClientRect()), duration: .46, ease: "power3.inOut", onComplete: finish });
  }

  return (
    <dialog className="viewer" ref={dialog} aria-label="NIVAS film viewer"
      onCancel={e => { e.preventDefault(); dismiss(); }}
      onClick={e => { if (e.target === e.currentTarget) dismiss(); }}>
      <button type="button" className="circle viewer-close" aria-label="Close film" onClick={dismiss}><X /></button>
      <div className="viewer-frame" ref={frame} {...swipe}>
        <video ref={video} key={reel.id} playsInline muted loop preload="none" disablePictureInPicture
          onLoadStart={() => { setError(false); setPlaying(false); setAudible(null); }}
          onVolumeChange={e => setAudible(e.currentTarget.muted ? null : reel.id)}
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setError(true)} aria-label={reel.title} src={reel.original} poster={reel.poster} />
        {!error && <button type="button" className="viewer-sound" onClick={toggleSound}>
          {audible === reel.id ? <><Volume2 /> Mute</> : <><VolumeX /> Unmute</>}
        </button>}
        {error ? <p role="alert">Film unavailable. <ContactLink to="instagram">Visit Instagram</ContactLink></p> :
          <button type="button" className="circle" aria-label={playing ? "Pause film" : "Play film"}
            onClick={() => {
              const player = video.current!;
              if (player.paused) void player.play().catch(() => setError(true));
              else player.pause();
            }}>{playing ? <Pause /> : <Play />}</button>}
      </div>
      <div className="viewer-info">
        <div key={reel.id} aria-live="polite">
          <p className="film-kicker">{String(selected.index + 1).padStart(2, "0")} — {reel.edit}</p>
          <h3>{reel.title}</h3>
          <p className="viewer-description">{reel.description}</p>
        </div>
        <div className="viewer-actions">
          <a className="ink-link" href={reel.href} onClick={() => { dialog.current?.close(); close(); }}>{reel.action} <ArrowUpRight /></a>
          <ContactLink to="whatsapp" className="viewer-enquire"
            message={`Hello NIVAS, I loved “${reel.title}” in your Film Journal. Could you share more details about the designs, available options and pricing? ${siteConfig.siteUrl}${reel.href}`}>
            <WhatsAppIcon /> Enquire on WhatsApp
          </ContactLink>
        </div>
        <Arrows label="film" move={move} />
        <ContactLink to="instagram" className="viewer-profile"><InstagramIcon /> @nivas.mbfurnishing</ContactLink>
      </div>
    </dialog>
  );
}
