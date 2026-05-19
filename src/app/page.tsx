"use client";

import { useState, useRef, useEffect } from "react";

interface Lead {
  name: string;
  company: string;
  phone: string;
  website: string;
  email: string;
  linkedin: string;
}

interface LogEntry {
  id: number;
  message: string;
}

type Status = "idle" | "running" | "done" | "error";
type View = "home" | "agent";

function logColor(msg: string): string {
  if (msg.startsWith("✅")) return "#34d399";
  if (msg.startsWith("🔍")) return "#60a5fa";
  if (msg.startsWith("🧠")) return "#a78bfa";
  if (msg.startsWith("📧")) return "#22d3ee";
  if (msg.startsWith("📊")) return "#c084fc";
  if (msg.startsWith("❌")) return "#f87171";
  if (msg.startsWith("⚠️")) return "#fbbf24";
  return "#64748b";
}

// ── Robot SVG avatar ──────────────────────────────────────────
function RobotAvatar({ color, size = 80 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Antenna */}
      <line x1="40" y1="14" x2="40" y2="6" stroke={color} strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="40" cy="4" r="3.5" fill={color}/>
      {/* Head */}
      <rect x="10" y="14" width="60" height="46" rx="12" fill={`${color}18`} stroke={color} strokeWidth="1.5"/>
      {/* Eyes */}
      <rect x="20" y="26" width="14" height="12" rx="4" fill={color} opacity="0.9"/>
      <rect x="46" y="26" width="14" height="12" rx="4" fill={color} opacity="0.9"/>
      <circle cx="27" cy="32" r="3" fill="white" opacity="0.9"/>
      <circle cx="53" cy="32" r="3" fill="white" opacity="0.9"/>
      <circle cx="28" cy="31" r="1.2" fill={color}/>
      <circle cx="54" cy="31" r="1.2" fill={color}/>
      {/* Mouth */}
      <rect x="24" y="46" width="32" height="6" rx="3" fill={color} opacity="0.5"/>
      <rect x="30" y="47" width="6" height="4" rx="1.5" fill={color} opacity="0.8"/>
      <rect x="44" y="47" width="6" height="4" rx="1.5" fill={color} opacity="0.8"/>
      {/* Ears */}
      <rect x="5" y="28" width="5" height="16" rx="2.5" fill={color} opacity="0.4"/>
      <rect x="70" y="28" width="5" height="16" rx="2.5" fill={color} opacity="0.4"/>
    </svg>
  );
}

// ── Agent employee data ────────────────────────────────────────
const AGENTS = [
  {
    id: "lead-gen",
    num: "01",
    name: "Alex",
    color: "#3b82f6",
    role: "Lead Generation Specialist",
    dept: "Sales & Prospecting",
    desc: "Finds verified leads in any niche — emails, phone numbers, websites and LinkedIn profiles, delivered in seconds.",
    skills: ["Google Maps", "Apify", "Web Scraping"],
    active: true,
  },
  {
    id: "cold-email",
    num: "02",
    name: "Maya",
    color: "#8b5cf6",
    role: "Cold Email Copywriter",
    dept: "Outreach & Marketing",
    desc: "Turns any lead list into personalized cold email sequences engineered to get replies and book calls.",
    skills: ["Claude AI", "Gmail API", "Copywriting"],
    active: false,
  },
  {
    id: "cold-dm",
    num: "03",
    name: "Jordan",
    color: "#10b981",
    role: "Cold DM Specialist",
    dept: "Social Outreach",
    desc: "Writes converting DMs for Instagram, LinkedIn and Twitter — tailored to each prospect automatically.",
    skills: ["Claude AI", "LinkedIn", "Instagram"],
    active: false,
  },
  {
    id: "lead-qual",
    num: "04",
    name: "Sam",
    color: "#f59e0b",
    role: "Lead Qualification Analyst",
    dept: "Revenue Operations",
    desc: "Scores and qualifies every lead against your ideal customer profile so you only pitch the best fits.",
    skills: ["Claude AI", "Sheets", "Scoring"],
    active: false,
  },
];

// ── Home Screen ────────────────────────────────────────────────
function HomeScreen({ onSelect }: { onSelect: () => void }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <main style={{ minHeight: "100vh", background: "#030712", color: "#f0f6ff", position: "relative", overflow: "hidden" }}>
      {/* Background glow */}
      <div style={{ position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "80vw", height: "60vh", background: "radial-gradient(ellipse, rgba(37,99,235,0.1) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* Header */}
      <header style={{ position: "relative", zIndex: 10, borderBottom: "1px solid rgba(30,58,95,0.5)", padding: "18px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#2563eb,#1d4ed8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, boxShadow: "0 4px 14px rgba(37,99,235,0.35)" }}>⚡</div>
          <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.03em" }}>AgentOS</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#475569" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 6px #22c55e" }} />
            4 agents online
          </div>
          <div style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.25)", borderRadius: 999, padding: "5px 14px", fontSize: 12, color: "#60a5fa", fontWeight: 600 }}>
            v1.0
          </div>
        </div>
      </header>

      {/* Hero */}
      <section style={{ position: "relative", zIndex: 10, padding: "64px 48px 48px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(37,99,235,0.07)", border: "1px solid rgba(37,99,235,0.18)", borderRadius: 999, padding: "6px 18px", fontSize: 12, color: "#60a5fa", marginBottom: 24, fontWeight: 500, letterSpacing: "0.05em" }}>
          ✦ &nbsp;YOUR AI EMPLOYEE ROSTER
        </div>
        <h1 className="gradient-text hero-fade" style={{ fontSize: 54, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 16 }}>
          Meet your AI team.
        </h1>
        <p style={{ color: "#475569", fontSize: 16, maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
          Each agent is a specialist. Click one to deploy them on a task — they work instantly, 24/7, no breaks.
        </p>
      </section>

      {/* Employee Cards Grid */}
      <section style={{ position: "relative", zIndex: 10, padding: "0 48px 80px", maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
          {AGENTS.map((agent) => {
            const isHovered = hoveredId === agent.id;
            return (
              <div
                key={agent.id}
                onClick={agent.active ? onSelect : undefined}
                onMouseEnter={() => setHoveredId(agent.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  background: isHovered
                    ? `linear-gradient(160deg, ${agent.color}18, #071428)`
                    : "linear-gradient(160deg, #0d1f3c, #071428)",
                  border: `1px solid ${isHovered ? agent.color + "55" : "rgba(30,58,95,0.7)"}`,
                  borderRadius: 20,
                  padding: "28px 22px 22px",
                  cursor: agent.active ? "pointer" : "default",
                  transition: "all 0.25s ease",
                  position: "relative",
                  overflow: "hidden",
                  textAlign: "center",
                  transform: isHovered ? "translateY(-4px)" : "none",
                  boxShadow: isHovered ? `0 16px 40px ${agent.color}22` : "none",
                }}
              >
                {/* Glow behind avatar */}
                <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", width: 120, height: 120, background: `radial-gradient(circle, ${agent.color}20 0%, transparent 70%)`, pointerEvents: "none" }} />

                {/* Status dot */}
                <div style={{ position: "absolute", top: 16, right: 16, display: "flex", alignItems: "center", gap: 5, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 999, padding: "3px 10px" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 5px #22c55e" }} />
                  <span style={{ fontSize: 10, color: "#22c55e", fontWeight: 600 }}>Online</span>
                </div>

                {/* Robot avatar */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 16, position: "relative", zIndex: 1 }}>
                  <div style={{ padding: 12, background: `${agent.color}12`, borderRadius: "50%", border: `1.5px solid ${agent.color}30` }}>
                    <RobotAvatar color={agent.color} size={72} />
                  </div>
                </div>

                {/* Agent number */}
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: agent.color, opacity: 0.7, marginBottom: 6, textTransform: "uppercase" }}>
                  Agent {agent.num}
                </div>

                {/* Name */}
                <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 4, color: "#e2eeff" }}>
                  {agent.name}
                </h2>

                {/* Role */}
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6, fontWeight: 500 }}>
                  {agent.role}
                </div>

                {/* Department badge */}
                <div style={{ display: "inline-block", background: `${agent.color}12`, border: `1px solid ${agent.color}25`, borderRadius: 999, padding: "3px 12px", fontSize: 11, color: agent.color, fontWeight: 600, marginBottom: 16 }}>
                  {agent.dept}
                </div>

                {/* Description */}
                <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.6, marginBottom: 20 }}>
                  {agent.desc}
                </p>

                {/* Skills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, justifyContent: "center", marginBottom: 20 }}>
                  {agent.skills.map((s) => (
                    <span key={s} style={{ fontSize: 10, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(30,58,95,0.8)", borderRadius: 5, padding: "3px 8px", color: "#334155", fontWeight: 500 }}>{s}</span>
                  ))}
                </div>

                {/* CTA */}
                <button
                  style={{
                    width: "100%",
                    padding: "10px 0",
                    borderRadius: 10,
                    background: `linear-gradient(135deg, ${agent.color}, ${agent.color}cc)`,
                    border: `1px solid ${agent.color}`,
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: agent.active ? "pointer" : "default",
                    transition: "all 0.2s",
                    letterSpacing: "0.01em",
                  }}
                >
                  Open
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

// ── Agent Screen ───────────────────────────────────────────────
function AgentScreen({ onBack }: { onBack: () => void }) {
  const [niche, setNiche] = useState("");
  const [count, setCount] = useState("10");
  const [status, setStatus] = useState<Status>("idle");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [sheetsSynced, setSheetsSynced] = useState(false);
  const [emailsFound, setEmailsFound] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  const addLog = (message: string) =>
    setLogs((p) => [...p, { id: Date.now() + Math.random(), message }]);

  const handleGenerate = async () => {
    if (!niche.trim() || status === "running") return;
    setStatus("running");
    setLogs([]);
    setLeads([]);
    setSheetsSynced(false);
    setEmailsFound(0);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche, count: parseInt(count) }),
      });
      if (!res.body) throw new Error("No stream");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        for (const line of decoder.decode(value).split("\n").filter((l) => l.startsWith("data:"))) {
          try {
            const data = JSON.parse(line.slice(5));
            if (data.type === "log") addLog(data.message);
            if (data.type === "lead") setLeads((p) => [...p, data.lead]);
            if (data.type === "sheets_synced") setSheetsSynced(true);
            if (data.type === "done") { setStatus("done"); setEmailsFound(data.emailsFound ?? 0); }
            if (data.type === "error") setStatus("error");
          } catch { /* skip */ }
        }
      }
    } catch (err) {
      addLog(`❌ ${err instanceof Error ? err.message : String(err)}`);
      setStatus("error");
    }
  };

  const handleExport = () => {
    const headers = ["Name", "Company", "Phone", "Website", "Email", "LinkedIn URL"];
    const rows = leads.map((l) => [l.name, l.company, l.phone, l.website, l.email, l.linkedin]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: `leads-${niche.replace(/\s+/g, "-")}.csv` }).click();
    URL.revokeObjectURL(url);
  };

  const reset = () => { setStatus("idle"); setNiche(""); setLogs([]); setLeads([]); };

  return (
    <main style={{ minHeight: "100vh", background: "#030712", color: "#f0f6ff" }}>
      <div style={{ position: "fixed", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "80vw", height: "60vh", background: "radial-gradient(ellipse, rgba(37,99,235,0.08) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      {/* Header */}
      <header style={{ position: "relative", zIndex: 10, borderBottom: "1px solid rgba(30,58,95,0.6)", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button onClick={onBack}
            style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 8, padding: "6px 14px", color: "#60a5fa", fontSize: 13, cursor: "pointer", transition: "all 0.15s", fontWeight: 500 }}
            onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.background = "rgba(37,99,235,0.15)"; }}
            onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.background = "rgba(37,99,235,0.08)"; }}
          >
            ← Back
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,rgba(37,99,235,0.2),rgba(29,78,216,0.1))", border: "1px solid rgba(37,99,235,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎯</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Lead Generation Agent</div>
              <div style={{ fontSize: 11, color: "#475569" }}>Powered by Apify · Google Maps</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="badge">⚡ Live</span>
          {sheetsSynced && <span className="badge sheets-badge">✓ Sheet synced</span>}
        </div>
      </header>

      {/* Input */}
      <section style={{ position: "relative", zIndex: 10, padding: "32px 32px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <input
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder='Type a niche — e.g. "gym owners in Dubai"'
            disabled={status === "running"}
            className="input-glow"
            style={{ flex: 1, background: "rgba(13,31,60,0.6)", border: "1px solid #1e3a5f", borderRadius: 12, padding: "14px 20px", fontSize: 15, color: "#f0f6ff", outline: "none", transition: "all 0.2s" }}
          />
          <select value={count} onChange={(e) => setCount(e.target.value)} disabled={status === "running"}
            style={{ background: "rgba(13,31,60,0.6)", border: "1px solid #1e3a5f", borderRadius: 12, padding: "14px 16px", color: "#64748b", fontSize: 14, cursor: "pointer", outline: "none" }}>
            <option value="10">10 leads</option>
            <option value="15">15 leads</option>
            <option value="20">20 leads</option>
            <option value="30">30 leads</option>
          </select>
          <button onClick={status !== "idle" ? reset : handleGenerate} disabled={status === "running"}
            className="btn-primary"
            style={{ borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: 14, color: "#fff", cursor: "pointer", whiteSpace: "nowrap" }}>
            {status === "running" ? "Running..." : status !== "idle" ? "↩ Reset" : "Find Leads →"}
          </button>
        </div>

        {status === "idle" && (
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["gym owners in Dubai", "fitness coaches in Miami", "web agencies in London", "dental clinics in Chicago"].map((ex) => (
              <button key={ex} onClick={() => setNiche(ex)}
                style={{ background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.15)", borderRadius: 999, padding: "5px 14px", fontSize: 12, color: "#475569", cursor: "pointer", transition: "all 0.15s" }}
                onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = "#60a5fa"; (e.target as HTMLButtonElement).style.borderColor = "rgba(37,99,235,0.4)"; }}
                onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = "#475569"; (e.target as HTMLButtonElement).style.borderColor = "rgba(37,99,235,0.15)"; }}
              >{ex}</button>
            ))}
          </div>
        )}
      </section>

      {/* Log + Table */}
      {status !== "idle" && (
        <section style={{ position: "relative", zIndex: 10, padding: "0 32px 60px", maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "280px 1fr", gap: 20, alignItems: "start" }}>
          <div ref={logRef} className="log-panel" style={{ padding: 16, height: 500, overflowY: "auto" }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#2563eb", marginBottom: 12, textTransform: "uppercase" }}>Agent Log</div>
            {logs.map((l) => (
              <div key={l.id} style={{ color: logColor(l.message), fontSize: 12, lineHeight: 1.65, marginBottom: 4, wordBreak: "break-all" }}>{l.message}</div>
            ))}
            {status === "running" && (
              <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#2563eb", animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            )}
          </div>

          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
              <StatCard value={leads.length} label="Leads found" color="#60a5fa" />
              <StatCard value={status === "running" ? leads.filter((l) => l.email).length : emailsFound || leads.filter((l) => l.email).length} label="Emails found" color="#34d399" />
              {sheetsSynced && (
                <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 10, padding: "10px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                  <span>✓</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#34d399" }}>Google Sheet updated</div>
                    <div style={{ fontSize: 11, color: "#475569" }}>{leads.length} rows added</div>
                  </div>
                </div>
              )}
              {status === "done" && (
                <button onClick={handleExport} style={{ marginLeft: "auto", background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 10, padding: "10px 20px", color: "#60a5fa", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  ⬇ Export CSV
                </button>
              )}
            </div>

            <div style={{ background: "rgba(13,31,60,0.5)", border: "1px solid #1e3a5f", borderRadius: 12, overflow: "hidden" }}>
              <div style={{ overflowX: "auto", maxHeight: 440, overflowY: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#040d1c", position: "sticky", top: 0, zIndex: 1 }}>
                      {["Name", "Company", "Phone", "Website", "Email", "LinkedIn"].map((h) => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#2563eb", borderBottom: "1px solid #1e3a5f", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, i) => (
                      <tr key={i} className="lead-row" style={{ borderBottom: "1px solid rgba(30,58,95,0.4)" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = "rgba(37,99,235,0.04)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = "")}
                      >
                        <td style={{ padding: "11px 16px", maxWidth: 130 }}>
                          <span style={{ color: "#e2eeff", fontWeight: 500 }}>{lead.name}</span>
                        </td>
                        <td style={{ padding: "11px 16px", fontWeight: 600, maxWidth: 180 }}>
                          <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#cbd5e1" }} title={lead.company}>{lead.company}</div>
                        </td>
                        <td style={{ padding: "11px 16px", whiteSpace: "nowrap" }}>
                          <span style={{ color: "#64748b", fontFamily: "var(--font-geist-mono)", fontSize: 12 }}>{lead.phone}</span>
                        </td>
                        <td style={{ padding: "11px 16px", maxWidth: 160 }}>
                          {lead.website ? (
                            <a href={lead.website} target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6", textDecoration: "none", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={lead.website}>
                              {lead.website.replace(/^https?:\/\/(www\.)?/, "")}
                            </a>
                          ) : <span style={{ color: "#1e3a5f" }}>—</span>}
                        </td>
                        <td style={{ padding: "11px 16px" }}>
                          <span style={{ background: "rgba(34,211,238,0.06)", border: "1px solid rgba(34,211,238,0.15)", borderRadius: 6, padding: "3px 8px", color: "#22d3ee", fontSize: 12, fontFamily: "var(--font-geist-mono)" }}>
                            {lead.email}
                          </span>
                        </td>
                        <td style={{ padding: "11px 16px" }}>
                          <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 6, padding: "3px 10px", color: "#60a5fa", fontSize: 12, textDecoration: "none", display: "inline-block" }}>
                            LinkedIn →
                          </a>
                        </td>
                      </tr>
                    ))}
                    {leads.length === 0 && (
                      <tr>
                        <td colSpan={6} style={{ padding: 40, textAlign: "center", color: "#1e3a5f" }}>
                          {status === "running" ? "Leads streaming in..." : "No leads found"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function StatCard({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <div style={{ background: "rgba(13,31,60,0.6)", border: "1px solid #1e3a5f", borderRadius: 10, padding: "10px 20px", minWidth: 90 }}>
      <div style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{label}</div>
    </div>
  );
}

// ── Root ───────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState<View>("home");
  if (view === "agent") return <AgentScreen onBack={() => setView("home")} />;
  return <HomeScreen onSelect={() => setView("agent")} />;
}
