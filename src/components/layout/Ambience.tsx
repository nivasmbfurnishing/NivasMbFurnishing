"use client";

import { useEffect, useRef, useState } from "react";

const key = "nivas-music";
type Player = { context: AudioContext; volume: GainNode; source: AudioBufferSourceNode };

export function Ambience() {
  const player = useRef<Player | null>(null);
  const enabled = useRef(false);
  const [status, setStatus] = useState<"off" | "resume" | "loading" | "playing" | "error">("off");

  useEffect(() => {
    try {
      // A saved preference offers Resume. A fresh document still needs a gesture.
      if (localStorage.getItem(key) === "on") queueMicrotask(() => setStatus("resume"));
    } catch { /* Storage can be disabled. */ }
    const sync = () => {
      const current = player.current;
      if (!current || !enabled.current) return;
      const { context, volume } = current;
      if (document.hidden || document.querySelector(".viewer[open]")) {
        void context.suspend();
      } else if (current.source.buffer) {
        void context.resume().then(() => {
          volume.gain.setTargetAtTime(.33, context.currentTime, .22);
        });
      }
    };
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("nivas:viewer", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("nivas:viewer", sync);
      void player.current?.context.close();
      player.current = null;
    };
  }, []);

  async function toggle() {
    const on = !enabled.current;
    enabled.current = on;
    try { localStorage.setItem(key, on ? "on" : "off"); } catch { /* Private browsing. */ }
    try {
      if (!on && player.current) {
        const { context, volume } = player.current;
        volume.gain.setTargetAtTime(0, context.currentTime, .07);
        setStatus("off");
        window.setTimeout(() => {
          if (!enabled.current && context.state === "running") void context.suspend();
        }, 420);
        return;
      }
      if (!player.current) {
        const context = new AudioContext();
        const volume = context.createGain();
        volume.gain.value = 0;
        const source = context.createBufferSource();
        source.loop = true;
        source.connect(volume).connect(context.destination);
        player.current = { context, volume, source };
      }
      const { context, volume, source } = player.current;
      setStatus("loading");
      await context.resume();
      if (!source.buffer) {
        const response = await fetch("/audio/nivas-ambience.mp3");
        if (!response.ok) throw new Error("Track unavailable");
        source.buffer = await context.decodeAudioData(await response.arrayBuffer());
        if (context.state === "closed") return;
        source.start();
      }
      if (document.hidden || document.querySelector(".viewer[open]")) await context.suspend();
      volume.gain.setTargetAtTime(.33, context.currentTime, .22);
      setStatus("playing");
    } catch {
      enabled.current = false;
      void player.current?.context.close();
      player.current = null;
      setStatus("error");
    }
  }

  const labels = { off: "Play ambient music", resume: "Resume ambient music", loading: "Loading ambient music",
    playing: "Pause ambient music", error: "Music unavailable. Retry playback" };
  return (
    <button className="sound" type="button" title={labels[status]} aria-label={labels[status]}
      aria-pressed={status === "playing"} disabled={status === "loading"} onClick={toggle}>
      <i /><i /><i /><i /><i />
      <span role="status" className="sr-only">{status === "error" ? labels.error : ""}</span>
    </button>
  );
}
