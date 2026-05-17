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
  return "#94a3b8";
}

// ── Home Screen ────────────────────────────────────────────────
function HomeScreen({ onSelect }: { onSelect: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <main style={{ minHeight: "100vh", background: "#06060f", color: "#f0f0ff" }}>
      {/* Header */}
      <header style={{ borderBottom: "1px solid #1e1e3a", padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚡</div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>AgentOS</span>
        </div>
        <span className="badge">Beta</span>
      </header>

      {/* Hero */}
      <section style={{ padding: "80px 40px 48px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 999, padding: "6px 16px", fontSize: 12, color: "#a78bfa", marginBottom: 24 }}>
          ✦ Your AI Agents
        </div>
        <h1 className="gradient-text" style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.1, marginBottom: 16 }}>
          Automate your<br />business on autopilot
        </h1>
        <p style={{ color: "#6b7280", fontSize: 16, maxWidth: 480, margin: "0 auto" }}>
          Pick an agent, give it a task, and watch it work. No code, no setup.
        </p>
      </section>

      {/* Agent Cards */}
      <section style={{ padding: "0 40px 80px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#4f46e5", textTransform: "uppercase", marginBottom: 20 }}>
          Available Agents
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {/* Lead Gen Card */}
          <div
            onClick={onSelect}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              background: hovered ? "#101025" : "#0c0c1e",
              border: `1px solid ${hovered ? "#4f46e5" : "#1e1e3a"}`,
              borderRadius: 16,
              padding: 24,
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: hovered ? "0 0 32px rgba(79,70,229,0.2)" : "none",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Glow blob */}
            <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />

            {/* Icon */}
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#7c3aed22,#4f46e522)", border: "1px solid #2d2b5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>
              🎯
            </div>

            {/* Label */}
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#7c3aed", textTransform: "uppercase", marginBottom: 8 }}>
              Agent 01
            </div>

            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" }}>
              Lead Generation
            </h2>
            <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, marginBottom: 20 }}>
              Type any niche and get a full prospect list with emails, websites, and LinkedIn links — automatically.
            </p>

            {/* Stats row */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              {[["Free", "Always"], ["30s", "Per run"], ["100%", "Automated"]].map(([val, label]) => (
                <div key={label} style={{ flex: 1, background: "#080814", borderRadius: 8, padding: "8px 0", textAlign: "center" }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#a78bfa" }}>{val}</div>
                  <div style={{ fontSize: 10, color: "#4b4b6b" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: hovered ? "#a78bfa" : "#4f46e5", transition: "color 0.2s" }}>
                Launch Agent →
              </span>
              <div style={{ display: "flex", gap: 4 }}>
                {["Google Maps", "Apify"].map((t) => (
                  <span key={t} style={{ fontSize: 10, background: "#1a1a3a", border: "1px solid #2a2a4a", borderRadius: 4, padding: "2px 6px", color: "#6b7280" }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Inactive agent cards — no badge, no click handler */}
          {[
            { icon: "✉️", title: "Cold Email Writer", label: "Agent 02", desc: "Generate personalized cold emails for any lead list in seconds.", tags: ["OpenAI", "SMTP"] },
            { icon: "📊", title: "Market Research", label: "Agent 03", desc: "Deep-dive competitor analysis and niche reports on demand.", tags: ["Perplexity", "Apify"] },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: "#0c0c1e",
                border: "1px solid #1e1e3a",
                borderRadius: 16,
                padding: 24,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ position: "absolute", top: -40, right: -40, width: 120, height: 120, background: "radial-gradient(circle, rgba(79,70,229,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg,#4f46e511,#7c3aed11)", border: "1px solid #2d2b5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>
                {card.icon}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", color: "#4f46e5", textTransform: "uppercase", marginBottom: 8 }}>
                {card.label}
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" }}>{card.title}</h2>
              <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, marginBottom: 20 }}>{card.desc}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#4f46e5" }}>Launch Agent →</span>
                <div style={{ display: "flex", gap: 4 }}>
                  {card.tags.map((t) => (
                    <span key={t} style={{ fontSize: 10, background: "#1a1a3a", border: "1px solid #2a2a4a", borderRadius: 4, padding: "2px 6px", color: "#6b7280" }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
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
    <main style={{ minHeight: "100vh", background: "#06060f", color: "#f0f0ff" }}>
      {/* Header */}
      <header style={{ borderBottom: "1px solid #1e1e3a", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <button
            onClick={onBack}
            style={{ background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 8, padding: "6px 14px", color: "#6b7280", fontSize: 13, cursor: "pointer", transition: "all 0.15s" }}
            onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = "#a78bfa"; (e.target as HTMLButtonElement).style.borderColor = "#4f46e5"; }}
            onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = "#6b7280"; (e.target as HTMLButtonElement).style.borderColor = "#1e1e3a"; }}
          >
            ← Back
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed22,#4f46e522)", border: "1px solid #2d2b5e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🎯</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Lead Generation Agent</div>
              <div style={{ fontSize: 11, color: "#6b7280" }}>Powered by Apify · Google Maps</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <span className="badge">⚡ Live</span>
          {sheetsSynced && <span className="badge sheets-badge">✓ Sheet synced</span>}
        </div>
      </header>

      {/* Input */}
      <section style={{ padding: "32px 32px 24px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <input
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            placeholder='Type a niche — e.g. "digital marketing agencies in Austin"'
            disabled={status === "running"}
            className="input-glow"
            style={{ flex: 1, background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 12, padding: "14px 20px", fontSize: 15, color: "#f0f0ff", outline: "none", transition: "all 0.2s" }}
          />
          <select
            value={count}
            onChange={(e) => setCount(e.target.value)}
            disabled={status === "running"}
            style={{ background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 12, padding: "14px 16px", color: "#94a3b8", fontSize: 14, cursor: "pointer", outline: "none" }}
          >
            <option value="10">10 leads</option>
            <option value="15">15 leads</option>
            <option value="20">20 leads</option>
            <option value="30">30 leads</option>
          </select>
          <button
            onClick={status !== "idle" ? reset : handleGenerate}
            disabled={status === "running"}
            className="btn-primary"
            style={{ borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: 14, color: "#fff", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}
          >
            {status === "running" ? "Running..." : status !== "idle" ? "↩ Reset" : "Find Leads →"}
          </button>
        </div>

        {status === "idle" && (
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["fitness coaches in Miami", "web design agencies in London", "dental clinics in Chicago", "real estate agents in Dubai"].map((ex) => (
              <button key={ex} onClick={() => setNiche(ex)}
                style={{ background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 999, padding: "4px 12px", fontSize: 12, color: "#6b7280", cursor: "pointer" }}
                onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = "#a78bfa"; (e.target as HTMLButtonElement).style.borderColor = "#4f46e5"; }}
                onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = "#6b7280"; (e.target as HTMLButtonElement).style.borderColor = "#1e1e3a"; }}
              >
                {ex}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Log + Table */}
      {status !== "idle" && (
        <section style={{ padding: "0 32px 60px", maxWidth: 1400, margin: "0 auto", display: "grid", gridTemplateColumns: "280px 1fr", gap: 20, alignItems: "start" }}>
          {/* Log */}
          <div ref={logRef} className="log-panel" style={{ padding: 16, height: 500, overflowY: "auto" }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#4f46e5", marginBottom: 12, textTransform: "uppercase" }}>Agent Log</div>
            {logs.map((l) => (
              <div key={l.id} style={{ color: logColor(l.message), fontSize: 12, lineHeight: 1.6, marginBottom: 4, wordBreak: "break-all" }}>
                {l.message}
              </div>
            ))}
            {status === "running" && (
              <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="pulse-dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "#7c3aed", animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            )}
          </div>

          {/* Leads */}
          <div>
            <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
              <StatCard value={leads.length} label="Leads found" color="#a78bfa" />
              <StatCard value={status === "running" ? leads.filter((l) => l.email).length : emailsFound || leads.filter((l) => l.email).length} label="Emails found" color="#22d3ee" />
              {sheetsSynced && (
                <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 10, padding: "10px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 18 }}>✓</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#34d399" }}>Google Sheet updated</div>
                    <div style={{ fontSize: 11, color: "#6b7280" }}>{leads.length} rows added</div>
                  </div>
                </div>
              )}
              {status === "done" && (
                <button onClick={handleExport} style={{ marginLeft: "auto", background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 10, padding: "10px 20px", color: "#a78bfa", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  ⬇ Export CSV
                </button>
              )}
            </div>

            <div style={{ background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 12, overflow: "hidden" }}>
              <div style={{ overflowX: "auto", maxHeight: 440, overflowY: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: "#080814", position: "sticky", top: 0, zIndex: 1 }}>
                      {["Name", "Company", "Phone", "Website", "Email", "LinkedIn"].map((h) => (
                        <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", color: "#4f46e5", borderBottom: "1px solid #1e1e3a", whiteSpace: "nowrap" }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, i) => (
                      <tr key={i} className="lead-row" style={{ borderBottom: "1px solid #12122a" }}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = "#10102a")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLTableRowElement).style.background = "")}
                      >
                        <td style={{ padding: "11px 16px", maxWidth: 130 }}>
                          {lead.name !== "—" ? <span style={{ color: "#f0f0ff", fontWeight: 500 }}>{lead.name}</span> : <span style={{ color: "#3d3d5c" }}>—</span>}
                        </td>
                        <td style={{ padding: "11px 16px", fontWeight: 600, maxWidth: 180 }}>
                          <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={lead.company}>{lead.company}</div>
                        </td>
                        <td style={{ padding: "11px 16px", whiteSpace: "nowrap" }}>
                          <span style={{ color: "#94a3b8", fontFamily: "var(--font-geist-mono)", fontSize: 12 }}>{lead.phone}</span>
                        </td>
                        <td style={{ padding: "11px 16px", maxWidth: 160 }}>
                          {lead.website ? (
                            <a href={lead.website} target="_blank" rel="noopener noreferrer" style={{ color: "#60a5fa", textDecoration: "none", display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={lead.website}>
                              {lead.website.replace(/^https?:\/\/(www\.)?/, "")}
                            </a>
                          ) : <span style={{ color: "#3d3d5c" }}>—</span>}
                        </td>
                        <td style={{ padding: "11px 16px" }}>
                          {lead.email ? (
                            <span style={{ background: "rgba(34,211,238,0.08)", border: "1px solid rgba(34,211,238,0.2)", borderRadius: 6, padding: "3px 8px", color: "#22d3ee", fontSize: 12, fontFamily: "var(--font-geist-mono)" }}>
                              {lead.email}
                            </span>
                          ) : <span style={{ color: "#3d3d5c", fontSize: 12 }}>Not found</span>}
                        </td>
                        <td style={{ padding: "11px 16px" }}>
                          <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" style={{ background: "rgba(79,70,229,0.12)", border: "1px solid rgba(79,70,229,0.3)", borderRadius: 6, padding: "3px 10px", color: "#818cf8", fontSize: 12, textDecoration: "none", display: "inline-block" }}>
                            in Search →
                          </a>
                        </td>
                      </tr>
                    ))}
                    {leads.length === 0 && (
                      <tr>
                        <td colSpan={5} style={{ padding: 40, textAlign: "center", color: "#3d3d5c" }}>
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
    <div style={{ background: "#0c0c1e", border: "1px solid #1e1e3a", borderRadius: 10, padding: "10px 20px", display: "flex", flexDirection: "column", minWidth: 90 }}>
      <span style={{ fontSize: 26, fontWeight: 800, color, lineHeight: 1 }}>{value}</span>
      <span style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>{label}</span>
    </div>
  );
}

// ── App Root ───────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState<View>("home");

  if (view === "agent") return <AgentScreen onBack={() => setView("home")} />;
  return <HomeScreen onSelect={() => setView("agent")} />;
}
