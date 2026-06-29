import { useState } from "react";
import { Shield, LayoutDashboard, FileText, CalendarDays, Bell, Scale, Settings, Code, Lock, Copy, Check, ChevronDown, ChevronUp, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAppContext } from "@/context/AppContext";

// ─── helpers ────────────────────────────────────────────────────────────────

function generateMockKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return "sk_live_" + result;
}

function maskKey(key: string): string {
  const last4 = key.slice(-4);
  return "sk_live_" + "•".repeat(12) + last4;
}

// ─── Key modal ──────────────────────────────────────────────────────────────

function KeyModal({ apiKey, onClose }: { apiKey: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-[520px] shadow-xl">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="text-[18px] font-semibold text-[#02000D]">New API Key Generated</h3>
            <p className="text-[13px] text-[#EF4444] mt-1 font-medium">You won't see this key again.</p>
          </div>
          <button onClick={onClose} className="text-[#7A6E66] hover:text-[#02000D] transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="bg-[#02000D] rounded-xl p-4 font-mono text-[13px] text-[#E8E0D8] break-all mb-4">
          {apiKey}
        </div>

        <button
          onClick={handleCopy}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-[10px] border border-[#E8E0D8] text-[14px] font-medium text-[#3D3630] hover:bg-[#F4F0EC] transition-colors mb-5"
        >
          {copied ? <Check size={15} className="text-[#10B981]" /> : <Copy size={15} />}
          {copied ? "Copied!" : "Copy Key"}
        </button>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-[10px] bg-[#07203F] text-white text-[14px] font-medium hover:bg-[#0A2F5A] transition-colors"
        >
          Done — I've saved this key
        </button>
      </div>
    </div>
  );
}

// ─── Method badge ────────────────────────────────────────────────────────────

function MethodBadge({ method }: { method: "GET" | "POST" }) {
  return (
    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-[4px] text-white ${method === "POST" ? "bg-[#3B82F6]" : "bg-[#10B981]"}`}>
      {method}
    </span>
  );
}

// ─── Endpoint card ──────────────────────────────────────────────────────────

interface EndpointCardProps {
  method: "GET" | "POST";
  path: string;
  description: string;
  requestSample?: object;
  responseSample: object;
}

function EndpointCard({ method, path, description, requestSample, responseSample }: EndpointCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white border border-[#E8E0D8] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-[#FAFAF9] transition-colors"
      >
        <MethodBadge method={method} />
        <span className="font-mono text-[14px] text-[#07203F] font-semibold flex-1">{path}</span>
        <span className="text-[13px] text-[#7A6E66] hidden md:block">{description}</span>
        {open ? <ChevronUp size={16} className="text-[#7A6E66] shrink-0" /> : <ChevronDown size={16} className="text-[#7A6E66] shrink-0" />}
      </button>

      {open && (
        <div className="border-t border-[#E8E0D8] px-5 py-5 space-y-4">
          <p className="text-[13px] text-[#7A6E66] md:hidden">{description}</p>

          {requestSample && (
            <div>
              <p className="text-[11px] font-bold text-[#7A6E66] uppercase tracking-widest mb-2">Request Body</p>
              <pre className="bg-[#02000D] text-[#E8E0D8] rounded-xl p-4 text-[12px] overflow-x-auto leading-relaxed">
                {JSON.stringify(requestSample, null, 2)}
              </pre>
            </div>
          )}

          <div>
            <p className="text-[11px] font-bold text-[#7A6E66] uppercase tracking-widest mb-2">Response</p>
            <pre className="bg-[#02000D] text-[#E8E0D8] rounded-xl p-4 text-[12px] overflow-x-auto leading-relaxed">
              {JSON.stringify(responseSample, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Sidebar nav item (shared with Dashboard) ────────────────────────────────

function NavItem({ icon: Icon, text, active, href }: { icon: any; text: string; active?: boolean; href?: string }) {
  const inner = (
    <span className={`w-full flex items-center gap-3 px-5 py-2 rounded-lg text-[14px] font-medium transition-colors ${
      active ? "bg-white/12 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
    }`}>
      <Icon size={18} />
      {text}
    </span>
  );
  if (href) return <Link href={href}>{inner}</Link>;
  return <button className="w-full text-left">{inner}</button>;
}

// ─── Locked state ────────────────────────────────────────────────────────────

function LockedGate() {
  const [, setLocation] = useLocation();
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-5 py-24">
      <div className="w-14 h-14 rounded-full bg-[#F4F0EC] border border-[#E8E0D8] flex items-center justify-center">
        <Lock size={24} className="text-[#7A6E66]" />
      </div>
      <div className="text-center">
        <p className="text-[16px] font-medium text-[#02000D] mb-1">API access requires All Access</p>
        <p className="text-[14px] text-[#7A6E66]">API access is part of the All Access plan.</p>
      </div>
      <button
        onClick={() => setLocation("/pricing")}
        className="bg-[#A65E46] text-white text-[14px] font-medium px-6 py-2.5 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
      >
        Upgrade to All Access
      </button>
    </div>
  );
}

// ─── Interfaces ──────────────────────────────────────────────────────────────

interface ApiKeyEntry {
  key: string;
  label: string;
  createdAt: string;
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DeveloperPage() {
  const { auth, subscription } = useAppContext();
  const [, setLocation] = useLocation();
  const [keys, setKeys] = useState<ApiKeyEntry[]>([]);
  const [pendingKey, setPendingKey] = useState<string | null>(null);

  const handleGenerateKey = () => {
    const newKey = generateMockKey();
    const label = `Key ${keys.length + 1}`;
    const createdAt = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    setPendingKey(newKey);
    setKeys(prev => [...prev, { key: newKey, label, createdAt }]);
  };

  const handleRevoke = (key: string) => {
    setKeys(prev => prev.filter(k => k.key !== key));
  };

  const getInitials = (name: string) =>
    name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();

  const isUnlocked = subscription === "all_access";

  return (
    <div className="min-h-[100dvh] flex bg-[#F4F0EC]">

      {/* Sidebar */}
      <div className="w-[240px] fixed inset-y-0 left-0 bg-[#07203F] flex flex-col z-10">
        <div className="p-6 flex items-center gap-2">
          <Shield size={24} className="text-[#A65E46]" />
          <span className="text-white font-semibold text-[18px]">ASAP Intel</span>
        </div>

        <div className="px-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#A65E46] flex items-center justify-center text-white font-medium">
              {getInitials(auth.userName || "Prashant Sharma")}
            </div>
            <div>
              <div className="text-white font-medium text-[14px]">{auth.userName || "Prashant Sharma"}</div>
              <div className="text-white/60 text-[12px]">
                {subscription === "all_access" ? "All Access" : subscription === "dashboard" ? "Dashboard" : "Free Plan"}
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={LayoutDashboard} text="Dashboard" href="/dashboard" />
          <NavItem icon={FileText} text="My Reports" />
          <NavItem icon={CalendarDays} text="Compliance Calendar" />
          <NavItem icon={Bell} text="Regulatory Alerts" />
          <NavItem icon={Scale} text="Verified Law Partners" />
          <NavItem icon={Settings} text="Settings" />
          {isUnlocked && (
            <NavItem icon={Code} text="Developer" active href="/dashboard/developer" />
          )}
        </nav>

        <div className="p-6 border-t border-white/10 mt-auto">
          <button
            className="w-full bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-9 text-[13px] rounded-md px-4 font-medium transition-colors"
            onClick={() => setLocation("/pricing")}
          >
            {subscription === "all_access" ? "Manage Plan →" : "Upgrade Plan →"}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-[240px] flex flex-col">
        {!isUnlocked ? (
          <LockedGate />
        ) : (
          <div className="p-8 space-y-8">

            {/* Page header */}
            <div>
              <h1 className="text-[26px] font-bold text-[#07203F] mb-1">Developer</h1>
              <p className="text-[14px] text-[#7A6E66]">API keys and reference documentation for embedding ASAPIntel into your workflow tools.</p>
            </div>

            {/* ── SECTION 1: API KEYS ────────────────────────────────────── */}
            <section className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-[18px] font-semibold text-[#07203F]">API Keys</h2>
                  <p className="text-[13px] text-[#7A6E66] mt-0.5">Each key authenticates your requests to the ASAPIntel API.</p>
                </div>
                <button
                  onClick={handleGenerateKey}
                  className="bg-[#A65E46] text-white text-[13px] font-medium px-4 py-2 rounded-[8px] hover:bg-[#8B4F3B] transition-colors whitespace-nowrap"
                >
                  Generate New Key
                </button>
              </div>

              {keys.length === 0 ? (
                <div className="border border-dashed border-[#E8E0D8] rounded-xl py-10 text-center">
                  <p className="text-[14px] text-[#B0A89E]">No API keys yet. Generate your first key above.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-[#E8E0D8] text-[12px] text-[#7A6E66] uppercase tracking-wide">
                        <th className="pb-3 font-semibold">Label</th>
                        <th className="pb-3 font-semibold">Key</th>
                        <th className="pb-3 font-semibold">Created</th>
                        <th className="pb-3 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0ECE8] text-[13px]">
                      {keys.map(k => (
                        <tr key={k.key}>
                          <td className="py-3 font-medium text-[#02000D]">{k.label}</td>
                          <td className="py-3 font-mono text-[#7A6E66]">{maskKey(k.key)}</td>
                          <td className="py-3 text-[#7A6E66]">{k.createdAt}</td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => handleRevoke(k.key)}
                              className="text-[#EF4444] hover:text-[#B91C1C] text-[12px] font-medium transition-colors"
                            >
                              Revoke
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-[12px] text-[#7A6E66] mt-4 pt-4 border-t border-[#F0ECE8]">
                Demo key for illustration only. It does not authenticate against a live API in this prototype.
              </p>
            </section>

            {/* ── SECTION 2: API REFERENCE ──────────────────────────────── */}
            <section>
              <h2 className="text-[20px] font-semibold text-[#07203F] mb-1">Endpoints</h2>
              <p className="text-[14px] text-[#7A6E66] mb-5">Response shapes match what you see in your dashboard and journeys today.</p>

              <div className="space-y-3">

                <EndpointCard
                  method="POST"
                  path="/v1/journeys"
                  description="Generate a new FDI intelligence journey"
                  requestSample={{
                    originCountry: "Singapore",
                    investorType: "PE / VC Fund",
                    instrument: "CCPS",
                    ownershipPct: 40,
                    sector: "Fintech",
                    dealValue: 6000000,
                    dealCurrency: "USD",
                    investmentRoute: "Direct",
                    hasIndiaEntity: "No"
                  }}
                  responseSample={{
                    journeyId: "j_abc123",
                    status: "completed"
                  }}
                />

                <EndpointCard
                  method="GET"
                  path="/v1/journeys/{id}"
                  description="Retrieve a completed journey"
                  responseSample={{
                    journeyId: "j_abc123",
                    scenarioSummary: "Singapore PE fund investing 40% in Indian fintech via CCPS",
                    overallVerdict: "Permitted - Automatic Route",
                    complexityScore: "MEDIUM",
                    phase1: {
                      route: "Automatic",
                      sectorCap: { maxAllowed: "100%", proposed: "40%" }
                    },
                    phase2: {
                      instrumentAnalysis: { chosenInstrument: "CCPS" }
                    }
                  }}
                />

                <EndpointCard
                  method="GET"
                  path="/v1/journeys/{id}/timeline"
                  description="Get compliance timeline for a journey"
                  responseSample={{
                    timeline: [
                      { label: "FC-GPR Filing", dayOffset: 30, description: "File Form FC-GPR on RBI FIRMS portal", status: "urgent" },
                      { label: "PAS-3 Filing", dayOffset: 30, description: "Return of allotment to MCA", status: "upcoming" }
                    ]
                  }}
                />

                <EndpointCard
                  method="POST"
                  path="/v1/journeys/{id}/chat"
                  description="Ask a follow-up question about a journey"
                  requestSample={{
                    question: "What happens if I miss FC-GPR?"
                  }}
                  responseSample={{
                    answer: "Missing the 30-day FC-GPR deadline triggers FEMA compounding penalties..."
                  }}
                />

                <EndpointCard
                  method="GET"
                  path="/v1/portfolio"
                  description="List all journeys for the authenticated account"
                  responseSample={{
                    journeys: [
                      {
                        journeyId: "j_abc123",
                        scenario: "Singapore PE - Fintech - 40% CCPS",
                        complexity: "MEDIUM",
                        route: "Automatic",
                        createdAt: "2026-06-14"
                      }
                    ]
                  }}
                />

              </div>
            </section>

          </div>
        )}
      </div>

      {/* Key modal */}
      {pendingKey && (
        <KeyModal apiKey={pendingKey} onClose={() => setPendingKey(null)} />
      )}
    </div>
  );
}
