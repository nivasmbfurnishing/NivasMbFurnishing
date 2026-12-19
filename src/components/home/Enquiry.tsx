"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site-config";
import { collections } from "@/data/collections";
import { trackGtmEvent } from "@/lib/gtm";

export function Enquiry() {
  const [opened, setOpened] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const interest = String(data.get("interest"));
    const message = String(data.get("message")).trim();
    if (!name || !message) {
      const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        name ? "textarea" : "input"
      )!;
      field.setCustomValidity(name ? "Please describe your enquiry." : "Please enter your name.");
      field.reportValidity();
      return;
    }
    const text = ["Hello NIVAS, I’m " + name + ".", "Enquiry: " + interest, "", message].join("\n");
    window.open(siteConfig.whatsappUrl + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    // Measures a valid form handoff. WhatsApp handles the actual send.
    trackGtmEvent("contact_form_submit");
    setOpened(true);
  }

  return (
    <form className="enquiry" aria-labelledby="enquiry-title" method="post"
      onSubmit={submit} onInput={(e) => {
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
          e.target.setCustomValidity("");
        }
        setOpened(false);
      }}>
      <h3 id="enquiry-title">Make an <em>enquiry.</em></h3>
      <label>Your name
        <input autoComplete="name" name="name" required maxLength={80} placeholder="Full name" />
      </label>
      <label>Interested in
        <select name="interest">
          <option>General enquiry</option>
          {collections.map(({ title }) => <option key={title}>{title}</option>)}
          <option>Showroom visit</option>
        </select>
        <ChevronDown />
      </label>
      <label>Your message
        <textarea name="message" required maxLength={750} rows={3} placeholder="Tell us about your space, colours or measurements…" />
      </label>
      <button type="submit" className="ink-link">Continue to WhatsApp <ArrowUpRight /></button>
      <p role="status">{opened
        ? "Your message is ready. Tap Send in WhatsApp to finish, or reopen it using the button above."
        : "We’ll prepare your message. Review it and tap Send in WhatsApp."}</p>
    </form>
  );
}
