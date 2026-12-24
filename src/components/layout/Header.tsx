"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { navigation } from "@/config/site-config";
import { Logo } from "@/components/ui/Brand";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/Social";
import { useReducedMotion } from "@/components/useReducedMotion";
import { Ambience } from "./Ambience";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const [section, setSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const active = path === "/" ? section : path.startsWith("/journal") ? "journal" : "collections";

  const rule = useRef<HTMLSpanElement>(null);
  const previous = useRef<HTMLElement | null>(null);

  // Keep the travelling underline without loading the motion library on every route.
  useLayoutEffect(() => {
    const line = rule.current;
    const from = previous.current;
    const to = line?.parentElement;
    previous.current = to ?? null;
    if (reduced || !line || !from || !to || from === to || !to.offsetWidth) return;
    const offset = from.offsetLeft - to.offsetLeft;
    const scale = from.offsetWidth / to.offsetWidth;
    const animation = line.animate([
      { transform: "translateX(" + offset + "px) scaleX(" + scale + ")" },
      { transform: "none" },
    ], { duration: 380, easing: "ease-out" });
    return () => animation.cancel();
  }, [active, reduced]);

  function navigate(event: { preventDefault(): void }, href: string) {
    document.documentElement.dataset.navVisited = "true";
    dialog.current?.close();

    // Next handles route changes. Jump directly when the section is already mounted.
    const [page, id] = href.split("#");
    if (page !== path) return;
    const target = document.getElementById(id || "main");
    if (!target) return;

    event.preventDefault();
    const hash = id ? "#" + id : "";
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", window.location.pathname + window.location.search + hash);
    }
    target.scrollIntoView({ behavior: "instant", block: "start" });
  }

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 960px)");
    const closeOnResize = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnResize);
    return () => desktop.removeEventListener("change", closeOnResize);
  }, []);

  useEffect(() => {
    if (path !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [data-nav]"));
    let stops: { y: number; name: string }[] = [];
    let last = "";
    let small: boolean | undefined;
    function update() {
      const y = window.scrollY;
      const name = stops.find((stop) => stop.y <= y)?.name ?? "home";
      if (last !== name) setSection(last = name);
      if (small !== (y > 48)) setCompact(small = y > 48);
    }
    function measure() {
      // Next can retain a hidden Journal page alongside the active homepage.
      stops = sections.filter(s => s.getClientRects().length > 0).map((s) => ({
        y: s.getBoundingClientRect().top + window.scrollY - window.innerHeight * .35,
        name: s.dataset.nav!,
      })).reverse();
      update();
    }
    const resize = new ResizeObserver(measure);
    sections.forEach((s) => resize.observe(s));
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
    };
  }, [path]);

  return (
    <header className={compact || path !== "/" ? "mast compact" : "mast"}>
      <Link href="/#home" aria-label="NIVAS home" onNavigate={e => navigate(e, "/#home")}><Logo /></Link>
      <nav aria-label="Main" className="desktop-nav">
        {navigation.map(({ id, label, href }) => (
          <Link href={href} key={id} aria-current={active === id ? "location" : undefined} onNavigate={e => navigate(e, href)}>
            {label}
            {active === id && <span ref={rule} className="nav-rule" />}
          </Link>
        ))}
      </nav>
      <div className="mast-actions">
        <Ambience />
        <ContactLink className="visit" to="whatsapp"><WhatsAppIcon /> WhatsApp <ArrowUpRight /></ContactLink>
      </div>
      <button type="button" className="menu-button" aria-label="Open navigation" aria-expanded={menuOpen}
        aria-controls="menu" onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>
        <span /><span />
      </button>
      <dialog ref={dialog} id="menu" className="menu" aria-label="Navigation" onClose={() => setMenuOpen(false)}>
        <div className="menu-head">
          <Logo />
          <button className="circle" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <nav aria-label="Mobile">
          {navigation.map(({ id, label, href }, i) => (
            <div key={id} style={{ animationDelay: i * 45 + "ms" }}>
              <Link href={href} aria-current={active === id ? "location" : undefined} onNavigate={e => navigate(e, href)}>
                {label}<ArrowUpRight />
              </Link>
            </div>
          ))}
        </nav>
        <Link className="button" href="/#showroom" onNavigate={e => navigate(e, "/#showroom")}>Visit Showroom <ArrowUpRight /></Link>
      </dialog>
    </header>
  );
}
