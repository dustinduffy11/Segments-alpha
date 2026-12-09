import { useState, type ReactNode } from "react";
import { C } from "./tokens";
import { Icon } from "./icons";

// Mindbody Core, recreated from a screenshot of the dashboard. Only the left nav and the
// Segments entry point are interactive; the rest is static so the focus stays on the flow.

const FONT = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const SERIF = "Georgia, 'Times New Roman', serif";

type NavItem = {
  id: string;
  label: string;
  icon: string;
  chevron?: boolean;
  divider?: boolean;
  children?: { id: string; label: string; external?: boolean }[];
};

export function Core({ segmentsOn, onOpenSegments }: { segmentsOn: boolean; onOpenSegments: () => void }) {
  const nav: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "classes", label: "Classes", icon: "classes" },
    { id: "appointments", label: "Appointments", icon: "appointments" },
    { id: "clients", label: "Clients", icon: "clients", divider: true },
    { id: "pos", label: "Point of Sale", icon: "pos" },
    ...(segmentsOn ? [] : [{ id: "concierge", label: "AI Concierge", icon: "concierge" }]),
    { id: "insights", label: "Insights", icon: "insights", chevron: true },
    {
      id: "marketing",
      label: "Marketing",
      icon: "marketing",
      chevron: true,
      children: [
        { id: "attentive", label: "Attentive Email & SMS", external: true },
        // Segments sits in Marketing, right after Attentive Email & SMS.
        ...(segmentsOn ? [{ id: "segments", label: "Segments", external: true }] : []),
        { id: "leads", label: "Lead Management" },
        { id: "addons", label: "Add-On Services" },
      ],
    },
    { id: "services", label: "Services & Products", icon: "services", chevron: true },
    { id: "staff", label: "Staff", icon: "staff" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];
  const [hint, setHint] = useState<string | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({ marketing: true });

  const click = (id: string) => {
    if (id === "segments") return onOpenSegments();
    if (id === "dashboard") return;
    if (id === "marketing") return setOpen((o) => ({ ...o, marketing: !o.marketing }));
    setHint("Not part of this prototype");
    window.setTimeout(() => setHint(null), 1600);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", fontFamily: FONT, color: C.ink, background: C.page }}>
      <TopBar />
      <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
        <nav
          aria-label="Main"
          style={{
            width: 240,
            flex: "none",
            background: C.navBg,
            borderRight: `1px solid ${C.line}`,
            padding: "16px 0",
            overflowY: "auto",
          }}
        >
          {nav.map((n) => (
            <div key={n.id}>
              {n.divider && <div style={{ height: 1, background: C.line, margin: "10px 16px 12px" }} />}
              <NavRow item={n} active={n.id === "dashboard"} expanded={!!open[n.id]} onClick={() => click(n.id)} />
              {n.children && open[n.id] && n.children.map((c) => <SubRow key={c.id} item={c} onClick={() => click(c.id)} />)}
            </div>
          ))}
          <div style={{ padding: "18px 26px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "4px 11px",
                borderRadius: 14,
                background: "#fff",
                color: C.green,
                fontWeight: 600,
                fontSize: 12,
                boxShadow: "0 0 0 1px #ececec",
              }}
            >
              Edit
            </span>
          </div>
        </nav>

        <main style={{ flex: 1, display: "flex", minWidth: 0, overflowY: "auto" }}>
          <div style={{ flex: 1, minWidth: 0, padding: "34px 36px 40px" }}>
            <h1 style={{ margin: 0, fontSize: 32, letterSpacing: "-0.02em", fontWeight: 700 }}>Welcome, Dustin!</h1>
            <div style={{ display: "flex", gap: 36, marginTop: 36, alignItems: "flex-start" }}>
              <Schedule />
              <Predictions />
            </div>
          </div>
          <Notifications />
        </main>
      </div>
      {hint && (
        <div
          role="status"
          style={{
            position: "fixed",
            left: 24,
            bottom: 24,
            background: C.ink,
            color: "#fff",
            padding: "10px 16px",
            borderRadius: 8,
            fontSize: 12,
            animation: "fadeIn 150ms",
          }}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

function NavRow({ item, active, expanded, onClick }: { item: NavItem; active: boolean; expanded: boolean; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      aria-expanded={item.children ? expanded : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "9px 22px",
        border: "none",
        background: active ? C.navActive : hover ? "#ededee" : "transparent",
        color: C.ink,
        fontSize: 13,
        fontWeight: 600,
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <Icon name={item.icon} size={20} color="#4a4a4a" />
      <span style={{ flex: 1 }}>{item.label}</span>
      {item.chevron && <Icon name={expanded ? "chevronUp" : "chevronDown"} size={16} color="#4a4a4a" />}
    </button>
  );
}

// A child of an expanded nav group (Marketing): indented under the icon, regular weight.
function SubRow({ item, onClick }: { item: { id: string; label: string; external?: boolean }; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 18px 8px 56px",
        border: "none",
        background: hover ? "#ededee" : "transparent",
        color: C.ink,
        fontSize: 13,
        fontWeight: 400,
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>
      <span style={{ flex: 1 }} />
      {item.external && <Icon name="externalLink" size={16} color="#4a4a4a" />}
    </button>
  );
}

function TopBar() {
  return (
    <header
      style={{
        height: 62,
        flex: "none",
        borderBottom: `1px solid ${C.line}`,
        display: "flex",
        alignItems: "center",
        padding: "0 18px",
        gap: 18,
        position: "relative",
      }}
    >
      <div style={{ width: 42, height: 42, borderRadius: 6, background: "#e8e8ea", display: "grid", placeItems: "center" }}>
        <Icon name="menu" size={20} color="#3a3a3a" />
      </div>
      <span style={{ fontSize: 30, fontWeight: 500, letterSpacing: "-0.04em", color: "#4a4a4a", lineHeight: 1 }}>mindbody</span>
      <div
        style={{
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          width: 360,
          height: 40,
          border: "1px solid #bdbdbd",
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 14px",
          color: "#8a8a8a",
          fontSize: 14,
        }}
      >
        <Icon name="search" size={18} color="#6b6b6b" />
        Find a client
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 26, color: "#5a5a5a" }}>
        <Icon name="clock" size={24} />
        <Icon name="checkCircle" size={24} />
        <span style={{ position: "relative", display: "inline-flex" }}>
          <Icon name="people" size={24} />
          <span
            style={{
              position: "absolute",
              top: -8,
              right: -9,
              background: "#222",
              color: "#fff",
              borderRadius: 10,
              fontSize: 10,
              fontWeight: 700,
              minWidth: 18,
              height: 18,
              display: "grid",
              placeItems: "center",
            }}
          >
            2
          </span>
        </span>
        <Icon name="help" size={24} />
        <Icon name="marketing" size={24} />
        <Icon name="chat" size={24} />
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            background: "#4a4a4a",
            color: "#fff",
            display: "grid",
            placeItems: "center",
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          DD
        </span>
      </div>
    </header>
  );
}

const SCHEDULE = [
  ["8:00 AM", "Chamomile Yoga", "Shavkat Calm", "0/2"],
  ["10:30 AM", "Reformer Pilates", "Maria Rivers", "0/10"],
  ["1:00 PM", "Sunrise Yoga", "Maria Rivers", "0/10"],
  ["5:00 PM", "Alex Test Yoga", "Maria Rivers", "0/1"],
  ["5:30 PM", "Alex Mat Pilates", "Maximo DeLeon", "0/2"],
];

function Schedule() {
  return (
    <section style={{ flex: "1 1 340px", minWidth: 0 }}>
      <h2 style={{ margin: 0, fontSize: 21, fontWeight: 600 }}>Today’s schedule</h2>
      <div style={{ display: "inline-flex", margin: "30px 0 16px", border: `1px solid ${C.line}`, borderRadius: 2, padding: 4 }}>
        <span style={{ background: "#ececee", padding: "6px 10px", fontSize: 10, letterSpacing: "0.08em", fontWeight: 600 }}>CLASSES</span>
        <span style={{ padding: "6px 10px", fontSize: 10, letterSpacing: "0.08em", fontWeight: 600, color: "#444" }}>APPOINTMENTS</span>
      </div>
      <div style={{ border: `1px solid ${C.line}` }}>
        {SCHEDULE.map(([time, name, who, cap]) => (
          <div key={time}>
            <div style={{ background: "#efeff0", padding: "13px 26px", fontWeight: 600, fontSize: 13 }}>{time}</div>
            <div style={{ padding: "14px 26px", display: "flex", alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: SERIF, color: C.green, fontSize: 15 }}>{name}</div>
                <div style={{ color: C.muted, fontSize: 13, marginTop: 8 }}>with {who}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ width: 52, height: 7, borderRadius: 4, background: "#e4e4e6", marginBottom: 12 }} />
                <span style={{ fontFamily: SERIF, fontSize: 12 }}>{cap}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Predictions() {
  return (
    <section style={{ flex: "1 1 340px", minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <h2 style={{ margin: 0, fontSize: 21, fontWeight: 600 }}>Client AI predictions</h2>
        <div style={{ display: "flex", gap: 20, fontSize: 14, whiteSpace: "nowrap", flex: "none" }}>
          <span style={{ color: C.green, borderBottom: `2px solid ${C.green}`, paddingBottom: 12 }}>At risk</span>
          <span style={{ color: C.muted }}>Big spenders</span>
        </div>
      </div>
      <div style={{ marginTop: 20, fontSize: 25, fontWeight: 600, color: C.green }}>$679</div>
      <div style={{ fontWeight: 600, fontSize: 15, marginTop: 4 }}>revenue at risk over 90 days</div>
      <div style={{ fontSize: 13, marginTop: 18, paddingBottom: 22, borderBottom: `1px solid ${C.line}` }}>
        View all in Analytics →
      </div>
      <div style={{ display: "flex", gap: 8, margin: "18px 0" }}>
        <span style={{ background: "#222", color: "#fff", borderRadius: 6, padding: "9px 10px", fontSize: 13 }}>All 2</span>
        <span style={{ border: `1px solid ${C.line}`, borderRadius: 6, padding: "9px 10px", fontSize: 13 }}>Members 2</span>
      </div>
      <Client name="ming hao" email="ming.hao.playlist@gmail.com" amount="$451" lines={["116 days since last visit", "1 missed booking in the past 90 days", "30 days between visits, usually"]} />
      <Client name="SafuhJE Sarayji" email="(925) 565-8966 Isrrael.Bosma@FusionInbox.com" amount="$228" lines={["61 days since last visit", "2 missed bookings in the past 90 days"]} />
    </section>
  );
}

function Client({ name, email, amount, lines }: { name: string; email: string; amount: string; lines: string[] }) {
  return (
    <div style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: 16, marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 600 }}>{name}</span>
        <span style={{ background: "#e8f1fb", color: "#1d4f91", borderRadius: 10, fontSize: 11, padding: "3px 9px" }}>Member</span>
      </div>
      <div style={{ color: C.muted, fontSize: 12, marginTop: 6 }}>{email}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, padding: "14px 16px", border: `1px solid ${C.line}`, borderRadius: 8, background: "#fcfcfc" }}>
        <div style={{ fontSize: 12, lineHeight: "18px", color: "#444" }}>
          {lines.map((l) => {
            const m = l.match(/^(\d+)(.*)$/);
            return (
              <div key={l}>
                {m ? <span style={{ fontWeight: 600 }}>{m[1]}</span> : null}
                {m ? m[2] : l}
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{amount}</div>
          <div style={{ fontSize: 11, color: C.muted }}>at risk</div>
        </div>
      </div>
    </div>
  );
}

function Notifications() {
  return (
    <aside style={{ width: 400, flex: "none", borderLeft: `1px solid ${C.line}`, background: "#fafafa", padding: "32px 24px" }}>
      <h2 style={{ margin: "0 0 26px", fontSize: 21, fontWeight: 600 }}>Notifications</h2>
      <Card>
        <span style={{ background: C.green, color: "#fff", borderRadius: 3, fontSize: 11, fontWeight: 700, padding: "3px 6px" }}>New</span>
        <div style={{ fontSize: 15, marginTop: 10, fontWeight: 500 }}>Your Sales Pipeline Daily Digest is ready</div>
        <div style={{ fontSize: 13, marginTop: 6 }}>1 leads need your attention today.</div>
        <div style={{ color: C.green, fontSize: 14, marginTop: 14 }}>View now</div>
      </Card>
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600 }}>
          Yesterday’s summary <Icon name="chevronDown" size={18} />
        </div>
      </Card>
      <Card accent>
        <div style={{ fontSize: 16, fontWeight: 600, lineHeight: "22px" }}>Save 30–40% on your business insurance with Mindbody</div>
        <div style={{ fontSize: 13, marginTop: 14 }}>Get a customized Mindbody Insurance quote in 30 seconds</div>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 13, lineHeight: "19px" }}>
          <li>Buy online</li>
          <li>We’ll help you switch AND get you refunded</li>
          <li>Fast claim payouts</li>
        </ul>
        <div style={{ color: C.green, fontSize: 14, marginTop: 14 }}>See Savings</div>
      </Card>
    </aside>
  );
}

function Card({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "18px 24px",
        marginBottom: 16,
        boxShadow: "0 1px 4px rgba(0,0,0,.12)",
        borderLeft: accent ? `4px solid ${C.green}` : undefined,
      }}
    >
      {children}
    </div>
  );
}
