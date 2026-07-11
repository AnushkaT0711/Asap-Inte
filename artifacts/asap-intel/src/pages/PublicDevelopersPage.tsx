import { useState } from "react";
import { Link } from "wouter";
import { Shield, ChevronDown, ChevronUp } from "lucide-react";
import { Navbar } from "@/components/Navbar";

// ─── Method badge ─────────────────────────────────────────────────────────────

function MethodBadge({ method }: { method: "GET" | "POST" }) {
  return (
    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-[4px] text-white ${method === "POST" ? "bg-[#3B82F6]" : "bg-[#10B981]"}`}>
      {method}
    </span>
  );
}

// ─── Endpoint card ────────────────────────────────────────────────────────────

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

// ─── Value prop card ──────────────────────────────────────────────────────────

function ValueCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
      <h3 className="text-[15px] font-semibold text-[#07203F] mb-2">{title}</h3>
      <p className="text-[13px] text-[#7A6E66] leading-relaxed">{body}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PublicDevelopersPage() {
  return (
    <div className="min-h-[100dvh] bg-[#F4F0EC]">
      <Navbar />

      <div className="max-w-[900px] mx-auto px-6 py-14 space-y-14">

        {/* Header + CTA banner */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-[38px] font-bold text-[#07203F] leading-tight">ASAPIntel API</h1>
              <p className="text-[17px] text-[#7A6E66] mt-3 max-w-[560px] leading-relaxed">
                Embed FDI regulatory intelligence into your own tools. The same analysis powering our dashboard, available as an API.
              </p>
            </div>
            <Link
              href="/pricing"
              className="shrink-0 inline-flex items-center gap-2 bg-[#A65E46] text-white text-[14px] font-medium px-6 py-3 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
            >
              Want API access? Get started with All Access &rarr;
            </Link>
          </div>
        </div>

        {/* Value props */}
        <div>
          <h2 className="text-[20px] font-semibold text-[#07203F] mb-5">What you can build</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ValueCard
              title="Route &amp; Cap Intelligence"
              body="Instant FDI route determination, sectoral cap checks, and PN3 screening for any investor-sector combination."
            />
            <ValueCard
              title="Compliance Timeline"
              body="Generate filing obligation timelines (FC-GPR, FLA, PAS-3) for any investment structure, ordered by deadline."
            />
            <ValueCard
              title="Compliance Calendar"
              body="Pull structured filing obligation timelines for any analysis — FC-GPR, FLA, PAS-3 — ordered by deadline date and enriched with FEMA references."
            />
          </div>
        </div>

        {/* Endpoints */}
        <div>
          <h2 className="text-[20px] font-semibold text-[#07203F] mb-1">Endpoints</h2>
          <p className="text-[14px] text-[#7A6E66] mb-5">
            Response shapes match exactly what you see in your dashboard and journeys. Click any endpoint to see sample request and response JSON.
          </p>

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
                overallVerdict: "PERMITTED",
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
                  { label: "PAS-3 Filing", dayOffset: 30, description: "Return of allotment to MCA", status: "upcoming" },
                  { label: "FLA Annual Return", dayOffset: 365, description: "File on RBI FLAIR portal by 15 July", status: "upcoming" }
                ]
              }}
            />

            <EndpointCard
              method="GET"
              path="/v1/calendar"
              description="Get upcoming compliance deadlines across all journeys"
              responseSample={{
                deadlines: [
                  { journeyId: "j_abc123", label: "FC-GPR Filing", dueDate: "2026-06-30", daysDue: 22, urgency: "urgent", femaRef: "Reg. 4, FEMA NDI Rules 2019" },
                  { journeyId: "j_abc123", label: "PAS-3 Return of Allotment", dueDate: "2026-06-30", daysDue: 22, urgency: "urgent", femaRef: "Section 42, Companies Act 2013" },
                  { journeyId: "j_abc123", label: "FLA Annual Return", dueDate: "2026-07-15", daysDue: 37, urgency: "upcoming", femaRef: "A.P. (DIR Series) Circular No. 145" }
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
                answer: "Missing the 30-day FC-GPR deadline triggers FEMA compounding penalties under Section 15 of FEMA 1999. RBI typically imposes compounding fees between ₹25,000 and ₹2 lakh for procedural delays on amounts under ₹10 Cr."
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
                    scenario: "Singapore PE — Fintech — 40% CCPS",
                    complexity: "MEDIUM",
                    route: "Automatic",
                    createdAt: "2026-06-14"
                  }
                ]
              }}
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#07203F] rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-[22px] font-semibold text-white mb-1">Ready to integrate?</h3>
            <p className="text-[14px] text-white/70">API access is included in the All Access plan.</p>
          </div>
          <Link
            href="/pricing"
            className="shrink-0 inline-flex items-center gap-2 bg-[#A65E46] text-white text-[15px] font-semibold px-7 py-3.5 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
          >
            Get API Access &rarr;
          </Link>
        </div>

        {/* Disclaimer + footer */}
        <p className="text-[12px] text-[#7A6E66] text-center pb-4">
          API endpoints shown are illustrative. This prototype demonstrates the API surface; live API access is not available in this demo.
        </p>

      </div>
    </div>
  );
}
