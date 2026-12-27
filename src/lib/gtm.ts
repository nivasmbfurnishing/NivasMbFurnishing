export type GtmEventName =
  | "whatsapp_click"
  | "phone_click"
  | "instagram_click"
  | "contact_form_submit"
  | "maps_directions_click"
  | "booking_click"
  | "journal_view" | "journal_scroll_50" | "journal_scroll_90"
  | "calculator_used" | "calculator_completed"
  | "journal_whatsapp_click" | "journal_get_directions_click"
  | "journal_collection_click" | "journal_related_article_click";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/** Call from a client-side action. Do not include personal information. */
export function trackGtmEvent(event: GtmEventName, article?: { article_slug: string; article_category: string }): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...article });
}
