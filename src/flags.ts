// Product flags, shared with the growth-design-system prototype: ?products=segments,campaigns
// With no ?products= param, everything is on (same as that prototype's default).
export type Product = "segments" | "campaigns" | "journeys" | "concierge";

export function readProducts(): Set<string> {
  const raw = new URLSearchParams(window.location.search).get("products");
  if (raw === null) return new Set(["segments", "campaigns", "journeys", "concierge"]);
  const ids = new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  );
  // Campaigns bring Segments with them, as in the reference prototype.
  if (ids.has("campaigns") || ids.has("journeys")) ids.add("segments");
  return ids;
}
