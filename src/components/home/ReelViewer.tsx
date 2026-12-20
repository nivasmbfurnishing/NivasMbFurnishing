"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { reels } from "@/data/reels";
import { Arrows } from "@/components/ui/Arrows";
import { useSwipe } from "@/components/ui/useSwipe";
import { useReducedMotion } from "@/components/useReducedMotion";
import { ContactLink } from "@/components/ui/ContactLink";
import { InstagramIcon } from "@/components/ui/Social";

export default function ReelViewer({ initial, close }: { initial: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(initial);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  const reduced = useReducedMotion();
  const reel = reels[index];

  function move(step: number) {
    video.current?.pause();
    setError(false);
    setIndex((i) => (i + step + reels.length) % reels.length);
  }
  const swipe = useSwipe(move);

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    document.dispatchEvent(new Event("nivas:viewer"));
    return () => {
      modal.close();
      document.dispatchEvent(new Event("nivas:viewer"));
    };
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    let disposed = false;
    const poster = new Image();
    poster.src = reel.poster;
    const play = () => {
      if (!disposed && !document.hidden && dialog.current?.open) {
        // The native controls remain available when autoplay is blocked.
        void player.play().catch(() => {});
      }
    };
    void poster.decode().then(play, play);
    const pause = () => { if (document.hidden) player.pause(); };
    document.addEventListener("visibilitychange", pause);
    return () => {
      disposed = true;
      player.pause();
      document.removeEventListener("visibilitychange", pause);
    };
  }, [reel]);

  return (
    <dialog className="viewer" ref={dialog} aria-label="NIVAS reel viewer"
      onClose={(e) => { if (!e.currentTarget.open) close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <button type="button" className="circle viewer-close" aria-label="Close reel" onClick={() => dialog.current?.close()}><X /></button>
      <ContactLink to="instagram" className="viewer-profile"><InstagramIcon /> @nivas.mbfurnishing</ContactLink>
      <motion.div className="viewer-frame" key={reel.src} {...swipe}
        initial={reduced ? false : { opacity: .4, scale: .975 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: reduced ? 0 : .48, bounce: .06 }}>
        {error ? <p role="alert">Playback unavailable. <a href={reel.src}>Open the original video</a></p> : (
          <video ref={video} playsInline controls preload="none" muted={muted}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onError={() => setError(true)} aria-label={reel.title} src={reel.src} poster={reel.poster} />
        )}
      </motion.div>
      <div className="viewer-controls">
        <p aria-live="polite">{reel.title}</p>
        {reels.length > 1 && <Arrows label="reel" move={move} />}
      </div>
    </dialog>
  );
}
