/**
 * Analytics must never receive conversation bodies, psychological profiles,
 * or other sensitive studio content. Allowed events are coarse product usage only.
 */
const ALLOWED = new Set(["page_view", "cta_click", "research_search_run"]);

export function track(event: string, props?: Record<string, string | number | boolean>) {
  if (!ALLOWED.has(event)) return;
  if (props) {
    for (const key of Object.keys(props)) {
      if (/message|prompt|conversation|diagnos|mood|thought/i.test(key)) return;
    }
  }
  // No vendor wired yet. Search Console / analytics IDs belong in env, not in chat payloads.
}
