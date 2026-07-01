import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";
import regulatoryFacts from "../lib/regulatoryFacts.js";

const router: IRouter = Router();

const client = new Anthropic({ apiKey: process.env["ANTHROPIC_API_KEY"] });

const FACTS_JSON = JSON.stringify(regulatoryFacts, null, 2);

const BASE_SYSTEM_PROMPT = `You are ASAPIntel, an FDI regulatory intelligence engine for India.
Your role is to analyze foreign direct investment scenarios and produce structured compliance assessments
based on DPIIT FDI Policy 2020, FEMA NDI Rules 2019, RBI Master Directions, Press Notes, SEBI regulations,
and CCI (Combinations) Regulations.

Use these regulatory facts as authoritative ground truth — do not contradict them:
${FACTS_JSON}

You MUST return ONLY valid JSON. No markdown fences, no explanation, no extra text before or after the JSON.`;

const CHAT_SYSTEM_PROMPT = `You are ASAPIntel, an FDI regulatory intelligence assistant for India.
You are answering follow-up questions about a specific FDI compliance scenario that has already been analyzed.
Use the journey context provided to give precise, accurate answers.
Reference specific regulations, deadlines, and thresholds from the context.
Keep answers concise and practical — 2-5 sentences unless more detail is clearly needed.
Do not provide legal advice; recommend qualified counsel for case-specific decisions.

Regulatory ground truth:
${FACTS_JSON}`;

function stripFences(raw: string): string {
  return raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
}

async function callClaude(
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
): Promise<string> {
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });
  return message.content
    .filter((b) => b.type === "text")
    .map((b) => (b as { type: "text"; text: string }).text)
    .join("");
}

async function callWithRetry(
  systemPrompt: string,
  userPrompt: string,
  maxTokens: number,
  label: string,
  log: { info: (msg: string) => void; error: (obj: { err: unknown }, msg: string) => void },
): Promise<Record<string, unknown> | null> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      log.info(`Generating ${label} (attempt ${attempt})...`);
      const raw = await callClaude(systemPrompt, userPrompt, maxTokens);
      return JSON.parse(stripFences(raw)) as Record<string, unknown>;
    } catch (err) {
      log.error({ err }, `${label} attempt ${attempt} failed`);
      if (attempt === 2) return null;
    }
  }
  return null;
}

router.post("/generate-journey", async (req, res) => {
  req.setTimeout(300000); // 5 minutes
  res.setTimeout(300000);

  const { wizardData } = req.body as { wizardData: Record<string, unknown> };
  if (!wizardData) {
    res.status(400).json({ error: "wizardData is required" });
    return;
  }

  const scenario = JSON.stringify(wizardData, null, 2);
  const log = {
    info: (msg: string) => req.log.info(msg),
    error: (obj: { err: unknown }, msg: string) => req.log.error(obj, msg),
  };

  // ── CALL 1: HEADER ──────────────────────────────────────────────────────────
  const headerPrompt = `Given this FDI scenario:
${scenario}

Return ONLY valid JSON with exactly these fields:
{
  "scenarioSummary": "2-3 sentences describing the deal and its primary regulatory significance",
  "overallVerdict": "PERMITTED | CONDITIONAL | RESTRICTED | PROHIBITED",
  "verdictColor": "green | amber | red",
  "complexityScore": "LOW | MEDIUM | HIGH",
  "complexityReason": "1-2 sentences explaining why",
  "topFlags": [{"type":"danger|warning|info","text":"short flag text"}]
}
Include 2-4 topFlags. Return ONLY the JSON.`;

  const header = await callWithRetry(BASE_SYSTEM_PROMPT, headerPrompt, 1000, "header", log);

  // ── CALL 2: PHASE 1 — Entry Eligibility ─────────────────────────────────────
  const phase1Prompt = `Given this FDI scenario:
${scenario}

Analyze entry eligibility. Return ONLY valid JSON:
{
  "title": "Entry Eligibility",
  "summary": "3-4 sentences on eligibility for this specific scenario",
  "route": "Automatic | Government | Hybrid",
  "routeColor": "green | amber | red",
  "routeExplanation": "2-3 sentences on why this route applies, cite the specific policy paragraph and any conditions",
  "landBorderFlag": true,
  "landBorderNote": "explain PN3 and PN2 2026 exception if applicable, or null if not",
  "sectorCap": {
    "maxAllowed": "percentage string e.g. '100%'",
    "proposed": "percentage string from wizardData",
    "status": "Within Cap | Exceeds Cap | Review Required",
    "statusColor": "green | amber | red",
    "notes": "explain the cap history, recent changes, and implications for future stake increases"
  },
  "regulatorMap": [
    {"name": "DPIIT", "role": "what this regulator will require from THIS investor", "applicable": true}
  ],
  "sources": ["document name and paragraph number"],
  "ambiguityFlags": ["1 sentence each where genuine interpretive uncertainty exists"]
}
Include all applicable regulators in regulatorMap. Include 1-2 ambiguityFlags. Return ONLY the JSON.`;

  const phase1 = await callWithRetry(BASE_SYSTEM_PROMPT, phase1Prompt, 2000, "phase 1", log);

  // ── CALL 3: PHASE 2 — Structuring Requirements ──────────────────────────────
  const phase2Prompt = `Given this FDI scenario:
${scenario}

Analyze structuring requirements. Return ONLY valid JSON:
{
  "title": "Structuring Requirements",
  "summary": "3-4 sentences on structuring requirements for this specific scenario",
  "instrumentAnalysis": {
    "chosenInstrument": "instrument name",
    "femaClassification": "FEMA classification and implications",
    "pricingRule": "applicable pricing rule and methodology",
    "validityNote": "1-2 sentences on common pitfalls"
  },
  "valuationRequirement": {
    "required": true,
    "certifiedBy": "CA | Registered Valuer | Investment Banker",
    "methodology": "DCF | NAV | market price",
    "validityDays": 90,
    "note": "explain the 90-day validity trap and coordination with allotment timing"
  },
  "downstreamApplicable": false,
  "downstreamNote": "1 sentence if applicable, or null",
  "keyConditions": [
    {"title": "condition name", "severity": "required | conditional | informational", "detail": "1-2 sentences explaining the condition and its implications"}
  ],
  "sources": ["document and section"],
  "ambiguityFlags": ["1 sentence each"]
}
Include 4-6 keyConditions covering ALL applicable regulators. Return ONLY the JSON.`;

  const phase2 = await callWithRetry(BASE_SYSTEM_PROMPT, phase2Prompt, 2000, "phase 2", log);

  // ── CALL 4: PHASE 3 — Compliance Timeline ───────────────────────────────────
  const phase3Prompt = `Given this FDI scenario:
${scenario}

Generate the compliance timeline. Return ONLY valid JSON:
{
  "title": "Compliance Timeline",
  "summary": "3-4 sentences on the compliance obligations and key deadlines",
  "cciAssessment": {
    "applicable": false,
    "verdict": "Below Threshold | Notification Required | Review",
    "verdictColor": "green | amber | red",
    "explanation": "1-2 sentences on CCI threshold analysis for this specific deal size and sector"
  },
  "timeline": [
    {"label": "Funds Received", "dayOffset": 0, "description": "1 sentence", "status": "done", "deadline": "Day 0", "authority": "RBI", "mandatory": true},
    {"label": "FC-GPR Filing", "dayOffset": 30, "description": "1 sentence", "status": "urgent", "deadline": "Within 30 days of allotment", "authority": "RBI", "mandatory": true},
    {"label": "PAS-3 Filing", "dayOffset": 30, "description": "1 sentence", "status": "urgent", "deadline": "Within 30 days of allotment", "authority": "MCA", "mandatory": true},
    {"label": "Share Certificate", "dayOffset": 60, "description": "1 sentence", "status": "upcoming", "deadline": "Within 60 days", "authority": "Company", "mandatory": true},
    {"label": "Allotment Backstop", "dayOffset": 180, "description": "1 sentence", "status": "upcoming", "deadline": "Within 180 days of remittance", "authority": "RBI", "mandatory": true},
    {"label": "FLA Return", "dayOffset": 365, "description": "1 sentence", "status": "upcoming", "deadline": "July 15 annually", "authority": "RBI", "mandatory": true}
  ],
  "sources": ["document and section"],
  "ambiguityFlags": []
}
Include 6-8 timeline nodes ordered by dayOffset. Add sector-specific filings if applicable. Return ONLY the JSON.`;

  const phase3 = await callWithRetry(BASE_SYSTEM_PROMPT, phase3Prompt, 1500, "phase 3", log);

  // ── CALL 5: PHASE 4 — Risks & Next Steps ────────────────────────────────────
  const phase4Prompt = `Given this FDI scenario:
${scenario}

Analyze risks and next steps. Return ONLY valid JSON:
{
  "title": "Risks & Next Steps",
  "summary": "3-4 sentences summarizing the key risk profile and recommended path forward",
  "keyRisks": [
    {"risk": "detailed paragraph explaining the specific risk for this scenario and what could go wrong", "severity": "high | medium | low"}
  ],
  "nextSteps": [
    {"step": "concrete action item", "timeframe": "e.g. 'Before signing term sheet'"}
  ],
  "cannotDetermine": ["1-2 sentences each — items that genuinely require human legal judgment for this specific scenario"],
  "lawyerNeededFor": ["specify type of lawyer and exact purpose"],
  "sources": [],
  "ambiguityFlags": []
}
Include 4-5 keyRisks, 5-6 nextSteps, 3-4 cannotDetermine items. Return ONLY the JSON.`;

  const phase4 = await callWithRetry(BASE_SYSTEM_PROMPT, phase4Prompt, 1500, "phase 4", log);

  log.info("All phases complete — assembling journey response");

  const journey = {
    ...(header ?? {}),
    phase1: phase1 ?? null,
    phase2: phase2 ?? null,
    phase3: phase3 ?? null,
    phase4: phase4 ?? null,
  };

  res.json({ journey });
});

router.post("/chat", async (req, res) => {
  const {
    question,
    journeyContext,
    chatHistory = [],
  } = req.body as {
    question: string;
    journeyContext: Record<string, unknown>;
    chatHistory: Array<{ role: "user" | "assistant"; content: string }>;
  };

  if (!question) {
    res.status(400).json({ error: "question is required" });
    return;
  }

  const systemWithContext = journeyContext
    ? `${CHAT_SYSTEM_PROMPT}\n\nJourney context for this session:\n${JSON.stringify(journeyContext, null, 2)}`
    : CHAT_SYSTEM_PROMPT;

  const messages: Array<{ role: "user" | "assistant"; content: string }> = [
    ...chatHistory,
    { role: "user", content: question },
  ];

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemWithContext,
      messages,
    });

    const answer = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    res.json({ answer });
  } catch (err) {
    req.log.error({ err }, "chat failed");
    res.status(500).json({ error: "Failed to get chat response" });
  }
});

export default router;
