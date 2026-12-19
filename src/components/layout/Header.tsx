"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { navigation } from "@/config/site-config";
import { Logo } from "@/components/ui/Brand";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/Social";
import { useReducedMotion } from "@/components/useReducedMotion";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    function update() {
      setCompact(window.scrollY > 48);
      const current = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.35).pop();
      setActive(current?.dataset.nav ?? "home");
    }
    const desktop = window.matchMedia("(min-width: 960px)");
    const closeOnResize = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnResize);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <header className={compact ? "mast compact" : "mast"}>
      <a href="#home" aria-label="NIVAS home"><Logo /></a>
      <nav aria-label="Main" className="desktop-nav">
        {navigation.map(({ id, label }) => (
          <a href={"#" + id} key={id} aria-current={active === id ? "location" : undefined}>
            {label}
            {active === id && <motion.span className="nav-rule" layoutId="section" transition={{ duration: reduced ? 0 : 0.4 }} />}
          </a>
        ))}
      </nav>
      <ContactLink className="visit" to="whatsapp"><WhatsAppIcon /> WhatsApp <ArrowUpRight /></ContactLink>
      <button type="button" className="menu-button" aria-label="Open navigation" aria-expanded={menuOpen}
        aria-controls="menu" onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }}>
        <span /><span />
      </button>
      <dialog ref={dialog} id="menu" className="menu" aria-label="Navigation"
        onClose={() => setMenuOpen(false)}>
        <div className="menu-head">
          <Logo />
          <button className="circle" aria-label="Close navigation" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <nav aria-label="Mobile">
          {navigation.map(({ id, label }, i) => (
            <motion.a key={id} href={"#" + id} onClick={() => dialog.current?.close()}
              initial={false} animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen || reduced ? 0 : 20 }}
              transition={{ duration: reduced ? 0 : 0.35, delay: menuOpen && !reduced ? i * 0.047 : 0 }}>
              {label}<ArrowUpRight />
            </motion.a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
