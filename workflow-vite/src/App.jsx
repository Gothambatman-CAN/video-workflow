import { useState } from "react";

const steps = [
  {
    phase: "01",
    label: "RESEARCH",
    title: "Idea & Keyword Discovery",
    tool: "VidIQ",
    toolUrl: "https://vidiq.com",
    color: "#00C2FF",
    icon: "🔍",
    actions: [
      "Find trending keywords in your niche",
      "Identify low-competition, high-volume topics",
      "Analyse competitor top-performing videos",
      "Generate daily video ideas via AI Coach",
    ],
    output: "Validated topic + target keywords",
  },
  {
    phase: "02",
    label: "SCRIPT",
    title: "Script Generation",
    tool: "Fliki / InVideo / Pictory",
    toolUrl: "https://fliki.ai",
    color: "#A259FF",
    icon: "✍️",
    actions: [
      "Paste keyword / topic into tool",
      "AI generates full video script",
      "Edit script for tone & brand voice",
      "Add hooks, CTA & platform-specific phrasing",
    ],
    output: "Polished, ready-to-use script",
  },
  {
    phase: "03",
    label: "PRODUCE",
    title: "AI Avatar Video Creation",
    tool: "Fliki AI Avatar / InVideo AI",
    toolUrl: "https://fliki.ai",
    color: "#FF6B6B",
    icon: "🎬",
    actions: [
      "Select or clone your AI avatar",
      "Paste script — AI generates voiceover",
      "Auto-match visuals / B-roll to scenes",
      "Add captions, branding & music",
    ],
    output: "Master video file (16:9 + 9:16)",
  },
  {
    phase: "04",
    label: "OPTIMISE",
    title: "SEO & Metadata",
    tool: "VidIQ",
    toolUrl: "https://vidiq.com",
    color: "#00C2FF",
    icon: "📈",
    actions: [
      "Generate optimised title variants",
      "Write keyword-rich description",
      "Add SEO tags from VidIQ suggestions",
      "Pick best publish time for your audience",
    ],
    output: "SEO-ready metadata package",
  },
  {
    phase: "05",
    label: "REPURPOSE",
    title: "Format for Every Platform",
    tool: "Fliki / InVideo / Pictory",
    toolUrl: "https://invideo.io",
    color: "#A259FF",
    icon: "♻️",
    actions: [
      "Export 16:9 → YouTube (full length)",
      "Clip 9:16 → TikTok & Instagram Reels",
      "Square crop + captions → LinkedIn",
      "Generate thumbnail for YouTube",
    ],
    output: "4 platform-ready video files",
  },
  {
    phase: "06",
    label: "PUBLISH",
    title: "Schedule & Distribute",
    tool: "Fliki Scheduler / InVideo",
    toolUrl: "https://fliki.ai",
    color: "#00E5A0",
    icon: "🚀",
    actions: [
      "Schedule YouTube upload with metadata",
      "Auto-post TikTok & Reels",
      "Post LinkedIn video with text hook",
      "Track performance via VidIQ analytics",
    ],
    output: "Live across all 4 platforms",
  },
];

const platforms = [
  { name: "YouTube", color: "#FF0000", icon: "▶" },
  { name: "TikTok", color: "#00F2EA", icon: "♪" },
  { name: "Instagram", color: "#E1306C", icon: "◈" },
  { name: "LinkedIn", color: "#0A66C2", icon: "in" },
];

export default function Workflow() {
  const [active, setActive] = useState(0);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      color: "#E8E8F0",
      padding: "0",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .step-card { cursor: pointer; transition: all 0.25s ease; border: 1px solid rgba(255,255,255,0.07); }
        .step-card:hover { transform: translateY(-2px); border-color: rgba(255,255,255,0.18); }
        .step-card.active { transform: translateY(-4px); }
        .arrow { color: rgba(255,255,255,0.2); font-size: 22px; display: flex; align-items: center; justify-content: center; }
        .action-item { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 10px; font-size: 13px; line-height: 1.5; }
        .dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
        .tag { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 11px; letter-spacing: 0.08em; font-weight: 500; }
        .platform-chip { display: flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 600; letter-spacing: 0.05em; }
        .connector { width: 2px; background: linear-gradient(to bottom, rgba(255,255,255,0.12), rgba(255,255,255,0.04)); margin: 0 auto; }
        a { color: inherit; text-decoration: none; }
        a:hover { opacity: 0.75; }
      `}</style>

      <div style={{ padding: "48px 32px 32px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00E5A0", boxShadow: "0 0 12px #00E5A0" }} />
          <span style={{ fontSize: 11, letterSpacing: "0.15em", color: "#888", textTransform: "uppercase" }}>AI Content Stack</span>
        </div>
        <h1 style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          marginBottom: 16,
        }}>
          Video Content<br />
          <span style={{ color: "#00C2FF" }}>Workflow Stack</span>
        </h1>
        <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6, maxWidth: 500 }}>
          From viral idea to published AI avatar video across 4 platforms — powered by VidIQ + Fliki / InVideo / Pictory.
        </p>
        <div style={{ display: "flex", gap: 8, marginTop: 24, flexWrap: "wrap" }}>
          {platforms.map(p => (
            <div key={p.name} className="platform-chip" style={{ background: p.color + "18", border: `1px solid ${p.color}40`, color: p.color }}>
              <span>{p.icon}</span> {p.name}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {steps.map((step, i) => (
            <div key={i}>
              <div
                className={`step-card${active === i ? " active" : ""}`}
                onClick={() => setActive(i)}
                style={{
                  background: active === i ? "#13131C" : "#0D0D14",
                  borderRadius: 12,
                  padding: "20px 24px",
                  borderColor: active === i ? step.color + "60" : undefined,
                  boxShadow: active === i ? `0 0 0 1px ${step.color}40, 0 8px 32px ${step.color}12` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: active === i ? 18 : 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: step.color + "15",
                      border: `1px solid ${step.color}35`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18,
                    }}>
                      {step.icon}
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 10, color: step.color, letterSpacing: "0.15em", fontWeight: 500 }}>{step.phase}</span>
                        <span className="tag" style={{ background: step.color + "15", color: step.color }}>{step.label}</span>
                      </div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, marginTop: 2 }}>{step.title}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <a href={step.toolUrl} target="_blank" rel="noopener noreferrer"
                      style={{
                        fontSize: 11, padding: "4px 10px", borderRadius: 6,
                        background: "#1A1A28", border: "1px solid #2A2A3A",
                        color: "#AAA", whiteSpace: "nowrap",
                      }}
                      onClick={e => e.stopPropagation()}
                    >
                      {step.tool} ↗
                    </a>
                    <div style={{ color: "#444", fontSize: 14, transition: "transform 0.2s", transform: active === i ? "rotate(180deg)" : "none" }}>▾</div>
                  </div>
                </div>
                {active === i && (
                  <div style={{ borderTop: `1px solid ${step.color}20`, paddingTop: 16 }}>
                    <div style={{ marginBottom: 14 }}>
                      {step.actions.map((a, j) => (
                        <div key={j} className="action-item" style={{ color: "#C0C0D0" }}>
                          <div className="dot" style={{ background: step.color }} />
                          {a}
                        </div>
                      ))}
                    </div>
                    <div style={{
                      background: step.color + "10",
                      border: `1px solid ${step.color}25`,
                      borderRadius: 8,
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}>
                      <span style={{ fontSize: 12, color: step.color }}>OUTPUT →</span>
                      <span style={{ fontSize: 13, color: "#DDD" }}>{step.output}</span>
                    </div>
                  </div>
                )}
              </div>
              {i < steps.length - 1 && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", height: 28 }}>
                  <div className="connector" style={{ height: "100%" }} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 40,
          background: "#0D0D14",
          border: "1px solid #1E1E2E",
          borderRadius: 14,
          padding: "24px 28px",
        }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, marginBottom: 16, color: "#888", letterSpacing: "0.05em", textTransform: "uppercase" }}>
            Full Stack Summary
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { label: "Research & Optimise", tool: "VidIQ", url: "https://vidiq.com", color: "#00C2FF" },
              { label: "Script + Produce + Repurpose", tool: "Fliki / InVideo / Pictory", url: "https://fliki.ai", color: "#A259FF" },
              { label: "Publish to", tool: "YouTube · TikTok · Instagram · LinkedIn", color: "#00E5A0" },
              { label: "Content style", tool: "AI Avatar (faceless)", color: "#FF6B6B" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.08em" }}>{item.label}</span>
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer"
                    style={{ fontSize: 13, color: item.color, fontWeight: 500 }}>
                    {item.tool} ↗
                  </a>
                ) : (
                  <span style={{ fontSize: 13, color: item.color, fontWeight: 500 }}>{item.tool}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 32, fontSize: 11, color: "#333", letterSpacing: "0.1em" }}>
          CLICK EACH STEP TO EXPAND · LINKS OPEN TOOL SITES
        </div>
      </div>
    </div>
  );
}
