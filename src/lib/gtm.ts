export type GtmEventName =
  | "whatsapp_click"
  | "phone_click"
  | "instagram_click"
  | "contact_form_submit"
  | "maps_directions_click"
  | "booking_click";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/** Call from a client-side action. Do not include personal information. */
export function trackGtmEvent(event: GtmEventName): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event });
}
