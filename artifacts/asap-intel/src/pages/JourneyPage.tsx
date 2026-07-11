import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Shield, Scale, AlertTriangle, ChevronDown, ChevronRight,
  CheckCircle, Clock, Loader2, FileText, Building2,
  ShieldAlert, Gavel, Send, MessageSquare, Lock,
} from "lucide-react";
import { useAppContext, type JourneyData, type JourneyTimeline } from "../context/AppContext";

// ─── helpers ────────────────────────────────────────────────────────────────

function verdictBadge(v: string, color: string) {
  const bg = color === "green" ? "bg-[#D1FAE5] text-[#065F46]"
    : color === "red" ? "bg-[#FEE2E2] text-[#991B1B]"
    : "bg-[#FEF3C7] text-[#92400E]";
  return <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${bg}`}>{v}</span>;
}

function complexityBadge(s: string) {
  const bg = s === "LOW" ? "bg-[#D1FAE5] text-[#065F46]"
    : s === "HIGH" ? "bg-[#FEE2E2] text-[#991B1B]"
    : "bg-[#FEF3C7] text-[#92400E]";
  return <span className={`text-[11px] font-semibold px-2 py-0.5 rounded uppercase tracking-wide ${bg}`}>{s}</span>;
}

// 270° gauge: starts at 135°, sweeps clockwise. cx=40 cy=40 r=28 strokeWidth=6
// Arc endpoint formula: x = 40 + 28*cos(θ°), y = 40 + 28*sin(θ°)
// Track  (270°): M 20.2,59.8 A 28,28 0 1,1 59.8,59.8   (large-arc=1)
// LOW 25% (67.5°, end=202.5°): large-arc=0
// MEDIUM 60% (162°, end=297°): large-arc=0
// HIGH 90% (243°, end=18°):  large-arc=1
const GAUGE_CONFIGS: Record<string, { arc: string; color: string }> = {
  LOW:    { arc: "M 20.2,59.8 A 28,28 0 0,1 14.13,29.28", color: "#10B981" },
  MEDIUM: { arc: "M 20.2,59.8 A 28,28 0 0,1 52.71,15.05", color: "#F59E0B" },
  HIGH:   { arc: "M 20.2,59.8 A 28,28 0 1,1 66.63,48.65", color: "#EF4444" },
};

function ComplexityGauge({ score }: { score: string }) {
  const cfg = GAUGE_CONFIGS[score] ?? GAUGE_CONFIGS["MEDIUM"];
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" aria-label={`Complexity: ${score}`}>
      {/* track */}
      <path
        d="M 20.2,59.8 A 28,28 0 1,1 59.8,59.8"
        fill="none"
        stroke="#F4F0EC"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* fill arc */}
      <path
        d={cfg.arc}
        fill="none"
        stroke={cfg.color}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* center label */}
      <text
        x="40"
        y="43"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="9"
        fontWeight="700"
        fontFamily="inherit"
        fill={cfg.color}
        letterSpacing="0.5"
      >
        {score}
      </text>
    </svg>
  );
}

function routeBadge(route: string) {
  const isAuto = route.toLowerCase().includes("auto");
  return (
    <span className={`text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wide ${isAuto ? "bg-[#D1FAE5] text-[#065F46]" : "bg-[#FEF3C7] text-[#92400E]"}`}>
      {route}
    </span>
  );
}

function SectionCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white border border-[#E8E0D8] rounded-[12px] p-6 ${className}`}>
      {children}
    </div>
  );
}

function SectionHeading({ icon, title, id }: { icon: React.ReactNode; title: string; id: string }) {
  return (
    <div id={id} className="flex items-center gap-2.5 mb-4 scroll-mt-20">
      <div className="text-[#A65E46]">{icon}</div>
      <h2 className="text-[16px] font-semibold text-[#07203F]">{title}</h2>
    </div>
  );
}

function AccordionRow({ label, severity = "medium", children }: { label: string; severity?: "low" | "medium" | "high"; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const bg = severity === "high" ? "bg-[#FEE2E2] text-[#991B1B]"
    : severity === "low" ? "bg-[#D1FAE5] text-[#065F46]"
    : "bg-[#FEF3C7] text-[#92400E]";
  return (
    <div className="border border-[#E8E0D8] rounded-[8px] overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#FAF8F6] transition-colors"
      >
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase shrink-0 ${bg}`}>{severity}</span>
          <span className="text-[14px] text-[#02000D] truncate">{label}</span>
        </div>
        <ChevronDown size={15} className={`text-[#7A6E66] shrink-0 ml-2 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-4 pb-4 text-[13px] text-[#4A4540] leading-relaxed border-t border-[#E8E0D8] pt-3">
          {children}
        </div>
      )}
    </div>
  );
}

// ─── Compliance Timeline ─────────────────────────────────────────────────────

const PULSE_STYLE = `
@keyframes urgentPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.5); }
  50%       { box-shadow: 0 0 0 6px rgba(239,68,68,0); }
}
.urgent-pulse { animation: urgentPulse 2s ease-in-out infinite; }
`;

const STATUS_COLOR: Record<string, string> = {
  done:     "#10B981",
  upcoming: "#3B82F6",
  urgent:   "#EF4444",
};

function ComplianceTimeline({ items }: { items: JourneyTimeline[] }) {
  const sorted = [...items].sort((a, b) => (a.dayOffset ?? 0) - (b.dayOffset ?? 0));
  return (
    <>
      <style>{PULSE_STYLE}</style>
      <div className="relative pl-7">
        {/* vertical line */}
        <div className="absolute left-[5px] top-3 bottom-3 w-[2px] bg-[#E8E0D8]" />

        <div>
          {sorted.map((item, i) => {
            const status = (item.status ?? (item.mandatory ? "urgent" : "upcoming")) as "done" | "upcoming" | "urgent";
            const color  = STATUS_COLOR[status] ?? "#3B82F6";
            const isLast = i === sorted.length - 1;

            return (
              <div key={i} className={`relative ${isLast ? "" : "mb-7"}`}>
                {/* circle on the line */}
                <div
                  className={`absolute -left-7 top-1.5 w-3 h-3 rounded-full shrink-0 ${status === "urgent" ? "urgent-pulse" : ""}`}
                  style={{ backgroundColor: color, width: 12, height: 12 }}
                />

                {/* content */}
                <div>
                  {/* day + label row */}
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[13px] font-bold text-[#02000D]">
                      Day {item.dayOffset ?? "—"}
                    </span>
                    {status === "urgent" && (
                      <span className="bg-[#FEE2E2] text-[#B91C1C] text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                        Urgent
                      </span>
                    )}
                    <span className="text-[16px] font-semibold text-[#02000D]">{item.label}</span>
                  </div>

                  {/* detail card */}
                  <div className="rounded-[8px] p-3.5" style={{ background: "#F8F6F4" }}>
                    <p className="text-[13px] text-[#4A4540] leading-snug">{item.deadline}</p>
                    {item.authority && (
                      <p className="text-[12px] text-[#7A6E66] mt-1">
                        Authority: {item.authority}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function PartnerCard({ name, city, tags, response, verified }: { name: string; city: string; tags: string; response: string; verified?: boolean }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-[10px] p-5 flex flex-col h-full relative">
      {verified && <div className="absolute top-4 right-4 bg-[#A65E46] w-2 h-2 rounded-full shadow-[0_0_0_2px_rgba(166,94,70,0.3)]" />}
      <div className="mb-3">
        <span className="bg-[#D9AA90] text-[#02000D] text-[11px] font-semibold px-2 py-0.5 rounded">{city}</span>
      </div>
      <h4 className="text-white font-medium text-[15px] mb-1">{name}</h4>
      <p className="text-white/70 text-[12px] mb-4">{tags}</p>
      <div className="mt-auto">
        <div className="text-white/55 text-[12px] mb-3">{response}</div>
        <button className="w-full bg-[#A65E46] hover:bg-[#8B4F3B] text-white py-2 rounded-md text-[13px] font-medium transition-colors">
          Request Introduction
        </button>
      </div>
    </div>
  );
}

// ─── phase navigator ─────────────────────────────────────────────────────────

const PHASES = [
  { id: "phase1", label: "Entry Eligibility", icon: <Shield size={14} /> },
  { id: "phase2", label: "Structuring", icon: <Building2 size={14} /> },
  { id: "phase3", label: "Timeline", icon: <Clock size={14} /> },
  { id: "phase4", label: "Risks & Next Steps", icon: <ShieldAlert size={14} /> },
];

function PhaseNav({ active }: { active: string }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <nav className="space-y-1">
      {PHASES.map(p => (
        <button
          key={p.id}
          onClick={() => scrollTo(p.id)}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-[8px] text-left text-[13px] transition-colors ${
            active === p.id
              ? "bg-[#07203F] text-white font-medium"
              : "text-[#4A4540] hover:bg-[#F0ECE8]"
          }`}
        >
          <span className={active === p.id ? "text-[#D9AA90]" : "text-[#A65E46]"}>{p.icon}</span>
          {p.label}
        </button>
      ))}
    </nav>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────

// ─── AI Q&A panel ────────────────────────────────────────────────────────────

const SUGGESTED_QUESTIONS = [
  "Is my route really automatic?",
  "What happens if I miss FC-GPR?",
  "Can I increase ownership later?",
  "What are the biggest risks?",
];

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function AiPanel({ journeyData }: { journeyData: JourneyData }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = { role: "user", content: question };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          journeyContext: journeyData,
          chatHistory: messages, // history before this message
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json() as { answer: string };
      setMessages([...nextHistory, { role: "assistant", content: data.answer }]);
    } catch {
      setMessages([...nextHistory, { role: "assistant", content: "Sorry, I couldn't get a response. Please try again." }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleChip = (q: string) => {
    setInput(q);
    send(q);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="w-[320px] shrink-0 bg-white border-l border-[#E8E0D8] flex flex-col overflow-hidden">

      {/* Header */}
      <div className="px-5 py-4 border-b border-[#E8E0D8] shrink-0">
        <div className="flex items-center gap-2 mb-0.5">
          <MessageSquare size={16} className="text-[#A65E46]" />
          <h3 className="text-[14px] font-semibold text-[#02000D]">Ask About Your Analysis</h3>
        </div>
      </div>

      {/* Suggested chips — only shown while chat is empty */}
      {isEmpty && (
        <div className="px-4 pt-4 pb-2 shrink-0">
          <p className="text-[11px] text-[#7A6E66] uppercase tracking-widest font-semibold mb-2.5">Suggested questions</p>
          <div className="flex flex-col gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleChip(q)}
                disabled={loading}
                className="text-left text-[12px] text-[#07203F] bg-[#F4F0EC] hover:bg-[#EBDED4] border border-[#E8E0D8] rounded-[8px] px-3 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[240px] rounded-[10px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                msg.role === "user"
                  ? "bg-[#07203F] text-white rounded-br-[3px]"
                  : "bg-[#F4F0EC] text-[#02000D] rounded-bl-[3px]"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-[#F4F0EC] rounded-[10px] rounded-bl-[3px] px-3.5 py-2.5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65E46] animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65E46] animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#A65E46] animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        {/* Re-show chips as a quick-access bar after first message */}
        {!isEmpty && !loading && (
          <div className="pt-1 flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleChip(q)}
                disabled={loading}
                className="text-[11px] text-[#7A6E66] bg-[#F4F0EC] hover:bg-[#EBDED4] border border-[#E8E0D8] rounded-full px-2.5 py-1 transition-colors disabled:opacity-40"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div className="px-4 pb-2 pt-2 border-t border-[#E8E0D8] shrink-0">
        <div className="flex items-center gap-2 bg-[#F8F6F4] border border-[#E8E0D8] rounded-[10px] pr-1 pl-3 py-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a follow-up question..."
            disabled={loading}
            className="flex-1 bg-transparent text-[13px] text-[#02000D] placeholder-[#B0A89E] outline-none py-1.5 disabled:opacity-50"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-7 h-7 rounded-[6px] bg-[#A65E46] hover:bg-[#8F4F3A] disabled:bg-[#D9C5BC] flex items-center justify-center transition-colors shrink-0"
          >
            <Send size={13} color="white" />
          </button>
        </div>
        <p className="text-[10px] text-[#B0A89E] text-center mt-2 leading-snug">
          Responses are preliminary intelligence only. Not legal advice.
        </p>
      </div>

    </div>
  );
}

// ─── phase navigator ─────────────────────────────────────────────────────────

const ALL_REGULATORS = ["DPIIT", "RBI", "SEBI", "CCI", "FIPB", "MHA", "ED"];

export default function JourneyPage() {
  const { journeyData, subscription } = useAppContext();
  const [activePhase] = useState("phase1");

  // ── Loading state ──────────────────────────────────────────────────────────
  if (!journeyData) {
    return (
      <div className="min-h-[100dvh] bg-[#F4F0EC] flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2 mb-6">
          <Shield size={28} className="text-[#A65E46]" />
          <span className="text-[#07203F] font-semibold text-lg">ASAPIntel</span>
        </div>
        <Loader2 size={32} className="text-[#A65E46] animate-spin" />
        <p className="text-[15px] text-[#4A4540]">Finalizing your analysis...</p>
      </div>
    );
  }

  const { scenarioSummary, overallVerdict, verdictColor, complexityScore, complexityReason, topFlags, phase1, phase2, phase3, phase4 } = journeyData;

  // ── Full layout ────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-[100dvh] bg-[#F4F0EC]">

      {/* Disclaimer banner */}
      <div className="sticky top-0 z-30 bg-[#07203F] text-white/80 text-[12px] py-2.5 px-5 text-center shrink-0">
        Preliminary Intelligence Only — This analysis is based on your inputs and does not constitute legal advice.
      </div>

      {/* Navbar row */}
      <div className="bg-white border-b border-[#E8E0D8] px-6 py-3 flex items-center gap-2 shrink-0 z-20">
        <Shield size={22} className="text-[#A65E46]" />
        <span className="text-[#07203F] font-semibold">ASAPIntel</span>
        <ChevronRight size={14} className="text-[#C8BFBA] mx-1" />
        <span className="text-[13px] text-[#7A6E66]">FDI Compliance Journey</span>
      </div>

      {/* Three-column body */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT: sticky phase navigator */}
        <div className="w-[240px] shrink-0 bg-white border-r border-[#E8E0D8] p-4 overflow-y-auto">
          <p className="text-[11px] font-semibold text-[#7A6E66] uppercase tracking-widest mb-3 px-1">Analysis Phases</p>
          <PhaseNav active={activePhase} />

          <div className="mt-6 border-t border-[#E8E0D8] pt-4">
            <p className="text-[11px] font-semibold text-[#7A6E66] uppercase tracking-widest mb-2 px-1">Verdict</p>
            <div className="px-1">{verdictBadge(overallVerdict, verdictColor)}</div>
            <p className="text-[11px] font-semibold text-[#7A6E66] uppercase tracking-widest mt-3 mb-1.5 px-1">Complexity</p>
            <div className="px-1">{complexityBadge(complexityScore)}</div>
            <p className="text-[11px] text-[#7A6E66] mt-1.5 px-1 leading-snug">{complexityReason}</p>
          </div>
        </div>

        {/* CENTER: scrollable content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[760px] mx-auto px-8 py-8 space-y-10">

            {/* ── HEADER CARD ─────────────────────────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SectionCard>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-[11px] text-[#7A6E66] uppercase tracking-widest font-semibold mb-1">Scenario Summary</p>
                    <p className="text-[15px] text-[#02000D] font-medium leading-snug">{scenarioSummary}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {verdictBadge(overallVerdict, verdictColor)}
                    <ComplexityGauge score={complexityScore} />
                  </div>
                </div>
                {topFlags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[#F0ECE8]">
                    {topFlags.map((f, i) => (
                      <span key={i} className="bg-[#FEF3C7] text-[#92400E] text-[11px] font-medium px-2.5 py-1 rounded-full">
                        ⚑ {f}
                      </span>
                    ))}
                  </div>
                )}
              </SectionCard>
            </motion.div>

            {/* ── PHASE 1 ─────────────────────────────────────────────── */}
            <section>
              <SectionHeading id="phase1" icon={<Shield size={18} />} title="Phase 1 — Entry Eligibility" />
              <div className="space-y-4">

                {/* Route card */}
                <SectionCard>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide">Route Determination</p>
                    {routeBadge(phase1.route)}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] text-[#7A6E66] mb-0.5">Sectoral Cap</p>
                      {typeof phase1.sectorCap === 'object' && phase1.sectorCap !== null ? (
                        <div className="space-y-1">
                          <p className="text-[14px] text-[#02000D] font-medium">
                            Max allowed: {phase1.sectorCap.maxAllowed} · Proposed: {phase1.sectorCap.proposed}
                          </p>
                          <span className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-full ${
                            phase1.sectorCap.statusColor === 'green' ? 'bg-emerald-100 text-emerald-800' :
                            phase1.sectorCap.statusColor === 'red' ? 'bg-red-100 text-red-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>{phase1.sectorCap.status}</span>
                          {phase1.sectorCap.notes && (
                            <p className="text-[12px] text-[#7A6E66] leading-relaxed">{phase1.sectorCap.notes}</p>
                          )}
                        </div>
                      ) : (
                        <p className="text-[14px] text-[#02000D] font-medium">{phase1.sectorCap as string}</p>
                      )}
                    </div>
                  </div>
                </SectionCard>

                {/* Land border warning */}
                {phase1.landBorderFlag && (
                  <div className="bg-[#FEF3C7] border border-[#FCD34D] border-l-4 border-l-[#F59E0B] rounded-[10px] p-4 flex gap-3">
                    <AlertTriangle size={16} className="text-[#D97706] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[13px] font-semibold text-[#92400E]">Press Note 3 (2020) Applies</p>
                      <p className="text-[12px] text-[#78350F] mt-0.5 leading-relaxed">
                        This investor's country of origin shares a land border with India. Prior Government approval is required unless the investor meets the beneficial ownership and non-control criteria introduced under Press Note 2 (2026 Series). Both scenarios are fully assessed in this analysis.
                      </p>
                    </div>
                  </div>
                )}

                {/* Regulator map */}
                <SectionCard>
                  <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-3">Regulator Map</p>
                  <div className="flex flex-wrap gap-2">
                    {ALL_REGULATORS.map(reg => {
                      const entry = phase1.regulatorMap.find(r => r.name === reg);
                      const active = entry?.applicable ?? false;
                      return (
                        <span key={reg} className={`text-[12px] font-medium px-3 py-1 rounded-full border ${
                          active
                            ? "bg-[#07203F] text-white border-[#07203F]"
                            : "bg-white text-[#C8BFBA] border-[#E8E0D8]"
                        }`}>
                          {reg}
                        </span>
                      );
                    })}
                  </div>
                </SectionCard>

              </div>
            </section>

            {subscription === 'free' && (
              <div className="bg-white border-2 border-[#A65E46] rounded-xl p-8 text-center">
                <div className="w-12 h-12 bg-[#A65E46]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock size={20} className="text-[#A65E46]" />
                </div>
                <h3 className="text-[20px] font-semibold text-[#02000D] mb-2">Your Free Analysis Includes Phase 1 Only</h3>
                <p className="text-[15px] text-[#7A6E66] max-w-[420px] mx-auto mb-6 leading-relaxed">
                  Unlock structuring requirements, compliance timeline, and next steps by upgrading to a paid plan.
                </p>
                <a
                  href="/pricing"
                  className="inline-flex items-center gap-2 bg-[#A65E46] text-white text-[15px] font-semibold px-7 py-3 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
                >
                  $199/mo — Upgrade to Dashboard &rarr;
                </a>
                <p className="text-[13px] text-[#7A6E66] mt-4">Full AI Q&amp;A panel included on all paid plans.</p>
              </div>
            )}

            <div className={subscription === 'free' ? 'blur-sm pointer-events-none select-none opacity-60' : ''}>

            {/* ── PHASE 2 ─────────────────────────────────────────────── */}
            <section>
              <SectionHeading id="phase2" icon={<Building2 size={18} />} title="Phase 2 — Structuring Requirements" />
              <div className="space-y-4">

                {/* Instrument analysis */}
                <SectionCard>
                  <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-3">Instrument Analysis</p>
                  {typeof phase2.instrumentAnalysis === 'object' && phase2.instrumentAnalysis !== null ? (
                    <div className="space-y-2">
                      <p className="text-[14px] font-semibold text-[#02000D]">{phase2.instrumentAnalysis.chosenInstrument}</p>
                      <div className="space-y-1 text-[13px] text-[#4A4540]">
                        <p><span className="text-[#7A6E66]">FEMA:</span> {phase2.instrumentAnalysis.femaClassification}</p>
                        <p><span className="text-[#7A6E66]">Pricing:</span> {phase2.instrumentAnalysis.pricingRule}</p>
                        <p><span className="text-[#7A6E66]">Note:</span> {phase2.instrumentAnalysis.validityNote}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#4A4540] leading-relaxed">{phase2.instrumentAnalysis as string}</p>
                  )}
                </SectionCard>

                {/* Valuation requirement */}
                <SectionCard className="border-l-4 border-l-[#A65E46]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-1.5">Valuation Requirement</p>
                      {typeof phase2.valuationRequirement === 'object' && phase2.valuationRequirement !== null ? (
                        <div className="space-y-1 text-[13px] text-[#4A4540]">
                          <p><span className="text-[#7A6E66]">Certified by:</span> {phase2.valuationRequirement.certifiedBy}</p>
                          <p><span className="text-[#7A6E66]">Methodology:</span> {phase2.valuationRequirement.methodology}</p>
                          {phase2.valuationRequirement.note && <p className="text-[#4A4540]">{phase2.valuationRequirement.note}</p>}
                        </div>
                      ) : (
                        <p className="text-[14px] text-[#4A4540] leading-relaxed">{phase2.valuationRequirement as string}</p>
                      )}
                    </div>
                    <div className="shrink-0 bg-[#EBDED4] rounded-[8px] px-3 py-2 text-center">
                      <p className="text-[22px] font-bold text-[#A65E46]">
                        {typeof phase2.valuationRequirement === 'object' && phase2.valuationRequirement !== null
                          ? phase2.valuationRequirement.validityDays
                          : 90}
                      </p>
                      <p className="text-[10px] text-[#7A6E66] font-medium">day validity</p>
                    </div>
                  </div>
                </SectionCard>

                {/* Key conditions */}
                {phase2.keyConditions.length > 0 && (
                  <div>
                    <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-2">Key Conditions</p>
                    <div className="space-y-2">
                      {phase2.keyConditions.map((c, i) => {
                        const label = typeof c === 'object' ? c.title : c;
                        const body = typeof c === 'object' ? c.detail : c;
                        const sev = (typeof c === 'object' ? c.severity : (i === 0 ? "high" : i === 1 ? "medium" : "low")) as "high" | "medium" | "low";
                        return (
                          <AccordionRow key={i} label={label} severity={sev}>
                            {body}
                          </AccordionRow>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>
            </section>

            {/* ── PHASE 3 ─────────────────────────────────────────────── */}
            <section>
              <SectionHeading id="phase3" icon={<Clock size={18} />} title="Phase 3 — Compliance Timeline" />
              <div className="space-y-4">

                {/* CCI */}
                <SectionCard>
                  <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-2">CCI Assessment</p>
                  {typeof phase3.cciAssessment === 'object' && phase3.cciAssessment !== null ? (
                    <div className="space-y-2">
                      <span className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
                        phase3.cciAssessment.verdictColor === 'green' ? 'bg-emerald-100 text-emerald-800' :
                        phase3.cciAssessment.verdictColor === 'red' ? 'bg-red-100 text-red-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>{phase3.cciAssessment.verdict}</span>
                      <p className="text-[14px] text-[#4A4540] leading-relaxed">{phase3.cciAssessment.explanation}</p>
                    </div>
                  ) : (
                    <p className="text-[14px] text-[#4A4540] leading-relaxed">{phase3.cciAssessment as string}</p>
                  )}
                </SectionCard>

                {/* Timeline */}
                {phase3.timeline.length > 0 && (
                  <SectionCard>
                    <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-6">Filing Timeline</p>
                    <ComplianceTimeline items={phase3.timeline} />
                  </SectionCard>
                )}

              </div>
            </section>

            {/* ── PHASE 4 ─────────────────────────────────────────────── */}
            <section>
              <SectionHeading id="phase4" icon={<ShieldAlert size={18} />} title="Phase 4 — Risks & Next Steps" />
              <div className="space-y-4">

                {/* Key risks */}
                {phase4.keyRisks.length > 0 && (
                  <div>
                    <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-2">Key Risks</p>
                    <div className="space-y-2">
                      {phase4.keyRisks.map((r, i) => {
                        const label = typeof r === 'object' ? r.risk : r;
                        const sev = (typeof r === 'object' ? r.severity : (i === 0 ? "high" : "medium")) as "high" | "medium" | "low";
                        return (
                          <AccordionRow key={i} label={label} severity={sev}>
                            {label}
                          </AccordionRow>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Next steps */}
                {phase4.nextSteps.length > 0 && (
                  <SectionCard>
                    <p className="text-[13px] font-semibold text-[#4A4540] uppercase tracking-wide mb-3">Recommended Next Steps</p>
                    <ol className="space-y-3">
                      {phase4.nextSteps.map((s, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="w-6 h-6 rounded-full bg-[#07203F] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                          <div>
                            <p className="text-[14px] text-[#4A4540] leading-relaxed">{typeof s === 'object' ? s.step : s}</p>
                            {typeof s === 'object' && s.timeframe && (
                              <p className="text-[12px] text-[#7A6E66] mt-0.5">{s.timeframe}</p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </SectionCard>
                )}

                {/* Cannot determine */}
                {phase4.cannotDetermine.length > 0 && (
                  <div className="bg-[#F8F6F4] border border-[#E8E0D8] rounded-[12px] p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText size={15} className="text-[#7A6E66]" />
                      <p className="text-[13px] font-semibold text-[#4A4540]">What This Analysis Cannot Determine</p>
                    </div>
                    <ul className="space-y-1.5">
                      {phase4.cannotDetermine.map((d, i) => (
                        <li key={i} className="flex gap-2 text-[13px] text-[#7A6E66]">
                          <span className="text-[#C8BFBA] mt-0.5">—</span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Lawyer needed for */}
                {phase4.lawyerNeededFor.length > 0 && (
                  <div className="bg-[#07203F]/5 border border-[#07203F]/20 rounded-[12px] p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Gavel size={15} className="text-[#07203F]" />
                      <p className="text-[13px] font-semibold text-[#07203F]">What You Need a Lawyer For</p>
                    </div>
                    <ul className="space-y-1.5">
                      {phase4.lawyerNeededFor.map((l, i) => (
                        <li key={i} className="flex gap-2 text-[13px] text-[#4A4540]">
                          <CheckCircle size={13} className="text-[#A65E46] mt-0.5 shrink-0" /> {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              </div>
            </section>

            {/* ── VERIFIED LAW PARTNERS ──────────────────────────────── */}
            <div className="bg-[#07203F] rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Scale size={22} className="text-white" />
                <h3 className="text-[20px] font-semibold text-white">Verified Law Partners</h3>
              </div>
              <p className="text-[14px] text-white/70 mb-7">
                Need professional support to execute this transaction? Connect with our curated panel of FDI specialists who have reviewed your journey.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <PartnerCard name="Krishnamurthy & Associates" city="Mumbai" tags="FEMA, Fintech FDI" response="Responds in 4 hours" />
                <PartnerCard name="Mehta Chambers" city="Bangalore" tags="Startup FDI, RBI Compounding" response="Responds in 2 hours" verified />
                <PartnerCard name="Varma & Co. Regulatory Counsel" city="New Delhi" tags="DPIIT Approvals, PN3 Clearances" response="Responds in 6 hours" />
              </div>
              <p className="text-white/40 text-[12px] text-center mt-7">
                ASAPIntel does not provide legal advice.
              </p>
            </div>

            </div>{/* end paywall blur wrapper */}

            <div className="h-12" />
          </div>
        </div>

        {/* RIGHT: AI Q&A panel */}
        {subscription !== 'free' && (
          <div className="contents">
            <AiPanel journeyData={journeyData} />
          </div>
        )}

      </div>
    </div>
  );
}
