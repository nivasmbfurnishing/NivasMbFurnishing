"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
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

  function handleHomeClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (path === "/" && (href === "/#home" || href === "/")) {
      e.preventDefault();
      dialog.current?.close();
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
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
      stops = sections.map((s) => ({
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
      <Link href="/#home" aria-label="NIVAS home" onClick={(e) => handleHomeClick(e, "/#home")}><Logo /></Link>
      <nav aria-label="Main" className="desktop-nav">
        {navigation.map(({ id, label, href }) => (
          <Link href={href} key={id} aria-current={active === id ? "location" : undefined} onClick={(e) => handleHomeClick(e, href)}>
            {label}
            {active === id && <motion.span className="nav-rule" layoutId="section" transition={{ duration: reduced ? 0 : .38 }} />}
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
            <motion.div key={id} initial={false} animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen || reduced ? 0 : 16 }}
              transition={{ duration: reduced ? 0 : .33, delay: menuOpen && !reduced ? i * .045 : 0 }}>
              <Link href={href} aria-current={active === id ? "location" : undefined} onClick={(e) => { dialog.current?.close(); handleHomeClick(e, href); }}>
                {label}<ArrowUpRight />
              </Link>
            </motion.div>
          ))}
        </nav>
        <Link className="button" href="/#showroom" onClick={() => dialog.current?.close()}>Visit Showroom <ArrowUpRight /></Link>
      </dialog>
    </header>
  );
}
