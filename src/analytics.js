// Sends events to the Google Analytics tag already in index.html.
// In GA4, mark `generate_lead` as a key event to see your real conversion rate:
// leads divided by visitors.
export function track(event, params = {}) {
  try {
    window.gtag?.("event", event, params)
  } catch {
    // Analytics must never break the page.
  }
}
