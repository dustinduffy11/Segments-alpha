import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Core } from "./Core";
import { readProducts } from "./flags";
// The real prototype app, imported from growth-design-system (see vite.config.ts).
// @ts-ignore -- the prototype's shell is untyped
import SmartDesk from "@gds/smartdesk-inbox";

// Flow: Core dashboard -> "Segments" in the left nav -> the real Segment Builder, in a new tab
// (/segments) (the prototype's /segments page, Current design system, same ?products= flags).
// The prototype rewrites the URL to "/" once it loads, so the builder tab remembers itself
// (per tab, via sessionStorage) and a reload stays in the builder instead of falling back to Core.
const KEY = "entry.builder";
const onAlphaPath = () => {
  try {
    if (location.pathname.startsWith("/segments")) sessionStorage.setItem(KEY, "1");
    // Only a refresh keeps the builder; a fresh visit to "/" (typed URL, link) is Core.
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav && nav.type !== "reload" && !location.pathname.startsWith("/segments")) sessionStorage.removeItem(KEY);
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return location.pathname.startsWith("/segments");
  }
};

function withFlags(path: string) {
  const q = new URLSearchParams(location.search);
  q.set("ds", "current"); // this demo uses the Current design system
  if (!q.has("products")) q.set("products", "segments,campaigns");
  // No Home page in this demo (agentic home is further down the roadmap).
  if (!q.has("ff")) q.set("ff", "agent_home:off");
  return path + "?" + q.toString();
}

// Trims the prototype's nav: hides the Analytics group (header + Marketing performance) and
// puts Segments first. The
// prototype ties it to the Campaigns product, so this trims it here rather than editing the repo.
function useTrimNav() {
  useEffect(() => {
    const trim = () => {
      // Segments goes first in the Growth group, under its heading (flex `order`, so the
      // prototype's own markup and click handlers are untouched).
      const find = (t: string) =>
        [...document.querySelectorAll("span")].find((s) => s.textContent === t && !s.children.length);
      const growth = find("Growth")?.parentElement;
      const seg = [...(growth?.parentElement?.children ?? [])].find(
        (c) => c !== growth && (c as HTMLElement).innerText.trim() === "Segments",
      ) as HTMLElement | undefined;
      if (growth && seg) {
        growth.style.order = "-2";
        seg.style.order = "-1";
      }
      // Settings is hidden. It lives in the account menu, which only exists while it is open.
      for (const row of document.querySelectorAll<HTMLElement>("div")) {
        if (row.innerText?.trim() === "Settings" && row.querySelector(":scope > svg")) row.style.display = "none";
      }
      // The nav title reads "Growth Suite" here instead of "Playlist CRM".
      for (const s of document.querySelectorAll("span, div")) {
        if (!s.children.length && s.textContent === "Playlist CRM" && s.firstChild) {
          s.firstChild.nodeValue = "Growth Suite";
        }
      }
      // Campaigns is shown as "Attentive marketing" and Journeys is hidden. Only the label's
      // text node is changed, so React's own nodes and click handlers stay intact.
      for (const row of [...(growth?.parentElement?.children ?? [])] as HTMLElement[]) {
        const text = row.innerText?.trim();
        if (text === "Journeys") row.style.display = "none";
        if (text === "Campaigns") {
          const label = [...row.querySelectorAll("span")].find((s) => s.textContent === "Campaigns");
          if (label?.firstChild) label.firstChild.nodeValue = "Attentive marketing";
        }
      }
      const label = [...document.querySelectorAll("span")].find(
        (s) => s.textContent === "Analytics" && !s.children.length,
      );
      for (let el = label?.parentElement ?? null; el; el = el.nextElementSibling as HTMLElement | null) {
        (el as HTMLElement).style.display = "none";
      }
    };
    trim();
    const mo = new MutationObserver(trim);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
}

// The prototype drops ?ds= and ?ff= from the URL as it loads, so a refresh would fall back to
// its defaults (design system v2). Pin the Current design system and Home-off in its own saved
// settings before it renders, so a refresh looks the same as the first load.
function pinPrototypeSettings() {
  try {
    localStorage.setItem("smartdesk.ds", "current");
    const flags = JSON.parse(localStorage.getItem("smartdesk.flags.v3") || "{}");
    localStorage.setItem("smartdesk.flags.v3", JSON.stringify({ ...flags, agent_home: false }));
  } catch {
    /* storage unavailable: the URL params still apply on first load */
  }
}

function Alpha() {
  pinPrototypeSettings();
  useTrimNav();
  return <SmartDesk />;
}

function App() {
  const products = readProducts();
  if (onAlphaPath()) return <Alpha />;
  // Segments opens the builder in a new tab, so Core stays where it is.
  const openBuilder = () => window.open(withFlags("/segments"), "_blank", "noopener");
  return <Core segmentsOn={products.has("segments")} onOpenSegments={openBuilder} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
