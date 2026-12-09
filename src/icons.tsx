import type { CSSProperties } from "react";

// Simple 24px stroke icons. Paths are hand-written approximations, enough for a prototype.
const PATHS: Record<string, string> = {
  dashboard: "M4 4h6v7H4zM14 4h6v4h-6zM14 12h6v8h-6zM4 15h6v5H4z",
  classes: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  appointments: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M12 14h2M16 14h2M8 17h2M12 17h2",
  clients: "M12 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM5 20c0-3.5 3-6 7-6s7 2.5 7 6z",
  pos: "M3 12l9-9h8v8l-9 9zM16 8h.01",
  concierge: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  insights: "M5 20V10M12 20V4M19 20v-7",
  marketing: "M4 10v4l12 5V5zM16 9a3 3 0 010 6M6 14l1 5h3l-1-4",
  services: "M4 20v-7h7v7zM14 4l3.5 6h-7zM17.5 20a3.5 3.5 0 100-7 3.5 3.5 0 000 7z",
  staff: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2.7-5 6-5s6 2 6 5zM16 6a3 3 0 010 5M18 14c2 .5 3 2 3 4",
  settings:
    "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15l1.6 1-2 3.4-1.8-.7a7 7 0 01-2 1.1L14.8 22h-4l-.4-2.2a7 7 0 01-2-1.1l-1.8.7-2-3.4 1.6-1a7 7 0 010-2.4l-1.6-1 2-3.4 1.8.7a7 7 0 012-1.1L10.8 4h4l.4 2.2a7 7 0 012 1.1l1.8-.7 2 3.4-1.6 1a7 7 0 010 2.4z",
  segments: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7a5 5 0 100 10 5 5 0 000-10zM12 11a1 1 0 100 2 1 1 0 000-2z",
  campaigns: "M4 10v4l12 5V5zM16 9a3 3 0 010 6",
  journeys: "M5 5a2 2 0 100 4 2 2 0 000-4zM19 15a2 2 0 100 4 2 2 0 000-4zM7 7h6a3 3 0 013 3v0a3 3 0 01-3 3h-2a3 3 0 00-3 3v0a3 3 0 003 3h4",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  chevronDown: "M6 9l6 6 6-6",
  chevronUp: "M6 15l6-6 6 6",
  sync: "M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4",
  chevronLeft: "M15 6l-6 6 6 6",
  arrowRight: "M5 12h14M13 6l6 6-6 6",
  arrowUpRight: "M7 17L17 7M8 7h9v9",
  plus: "M12 5v14M5 12h14",
  more: "M12 6h.01M12 12h.01M12 18h.01",
  sidebar: "M4 5h16v14H4zM15 5v14",
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 12l5 5 9-10",
  people: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2.7-5 6-5s6 2 6 5zM16 6a3 3 0 010 5M18 14c2 .5 3 2 3 4",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  checkCircle: "M12 21a9 9 0 100-18 9 9 0 000 18zM8 12l3 3 5-6",
  bell: "M6 17V11a6 6 0 1112 0v6l1.5 2h-15zM10 21h4",
  help: "M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 3.5M12 17h.01",
  chat: "M4 5h16v11H9l-5 4z",
  download: "M12 4v12M7 11l5 5 5-5M5 20h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  externalLink: "M14 4h6v6M20 4l-9 9M18 14v5H5V6h5",
};

export function Icon({
  name,
  size = 20,
  color = "currentColor",
  stroke = 1.6,
  style,
}: {
  name: keyof typeof PATHS | string;
  size?: number;
  color?: string;
  stroke?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none", ...style }}
      aria-hidden="true"
    >
      <path d={PATHS[name] ?? ""} />
    </svg>
  );
}
