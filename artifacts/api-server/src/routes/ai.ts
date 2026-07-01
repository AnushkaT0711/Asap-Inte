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

const STRICT_BREVITY = `STRICT RULE: Your response must be under 800 tokens. Use maximum 10 words per string value. No long sentences. No paragraphs. Be telegraphic.\n\n`;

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
  req.setTimeout(300000);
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
  const headerPrompt = `${STRICT_BREVITY}Given this FDI scenario:
${scenario}

Return ONLY valid JSON:
{
  "scenarioSummary": "one sentence, max 20 words",
  "overallVerdict": "PERMITTED | CONDITIONAL | RESTRICTED | PROHIBITED",
  "verdictColor": "green | amber | red",
  "complexityScore": "LOW | MEDIUM | HIGH",
  "complexityReason": "max 10 words",
  "topFlags": ["max 8 words each, 2-4 items"]
}
Return ONLY the JSON.`;

  const header = await callWithRetry(BASE_SYSTEM_PROMPT, headerPrompt, 500, "header", log);

  // ── CALL 2: PHASE 1 — Entry Eligibility ─────────────────────────────────────
  const phase1Prompt = `${STRICT_BREVITY}Given this FDI scenario:
${scenario}

Analyze entry eligibility. Return ONLY valid JSON:
{
  "title": "Entry Eligibility",
  "summary": "max 25 words",
  "route": "Automatic | Government | Hybrid",
  "routeColor": "green | amber | red",
  "routeExplanation": "max 15 words citing specific policy",
  "landBorderFlag": true,
  "landBorderNote": "max 10 words or null",
  "sectorCap": {
    "maxAllowed": "e.g. 100%",
    "proposed": "e.g. 40%",
    "status": "Within Cap | Exceeds Cap | Review Required",
    "statusColor": "green | amber | red",
    "notes": "max 15 words on cap and implications"
  },
  "regulatorMap": [
    {"name": "DPIIT", "applicable": true},
    {"name": "RBI / FEMA", "applicable": true},
    {"name": "SEBI", "applicable": false},
    {"name": "CCI", "applicable": false},
    {"name": "Sector Regulator", "applicable": false}
  ],
  "sources": ["max 3 items, document name and section only"],
  "ambiguityFlags": ["max 2 items, max 8 words each"]
}
Return ALL five regulatorMap entries. Return ONLY the JSON.`;

  const phase1 = await callWithRetry(BASE_SYSTEM_PROMPT, phase1Prompt, 1200, "phase 1", log);

  // ── CALL 3: PHASE 2 — Structuring Requirements ──────────────────────────────
  const phase2Prompt = `${STRICT_BREVITY}Given this FDI scenario:
${scenario}

Analyze structuring requirements. Return ONLY valid JSON:
{
  "title": "Structuring Requirements",
  "summary": "max 25 words",
  "instrumentAnalysis": {
    "chosenInstrument": "instrument name",
    "femaClassification": "max 10 words",
    "pricingRule": "max 10 words",
    "validityNote": "max 10 words"
  },
  "valuationRequirement": {
    "required": true,
    "certifiedBy": "CA | Registered Valuer | Investment Banker",
    "methodology": "DCF | NAV | market price",
    "validityDays": 90,
    "note": "max 10 words on 90-day validity"
  },
  "downstreamApplicable": false,
  "downstreamNote": "max 10 words or null",
  "keyConditions": [
    {"title": "max 5 words", "severity": "required | conditional | informational", "detail": "max 15 words"}
  ],
  "sources": ["max 3 items, document name and section only"],
  "ambiguityFlags": ["max 2 items, max 8 words each"]
}
Include 4-6 keyConditions. Return ONLY the JSON.`;

  const phase2 = await callWithRetry(BASE_SYSTEM_PROMPT, phase2Prompt, 1200, "phase 2", log);

  // ── CALL 4: PHASE 3 — Compliance Timeline ───────────────────────────────────
  const phase3Prompt = `${STRICT_BREVITY}Given this FDI scenario:
${scenario}

Generate compliance timeline. Return ONLY valid JSON:
{
  "title": "Compliance Timeline",
  "summary": "max 25 words",
  "cciAssessment": {
    "applicable": false,
    "verdict": "Below Threshold | Notification Required | Review",
    "verdictColor": "green | amber | red",
    "explanation": "max 15 words on CCI threshold"
  },
  "timeline": [
    {"label": "Funds Received", "dayOffset": 0, "description": "max 8 words", "status": "done", "deadline": "Day 0", "authority": "RBI", "mandatory": true},
    {"label": "FC-GPR Filing", "dayOffset": 30, "description": "max 8 words", "status": "urgent", "deadline": "Within 30 days", "authority": "RBI", "mandatory": true},
    {"label": "PAS-3 Filing", "dayOffset": 30, "description": "max 8 words", "status": "urgent", "deadline": "Within 30 days", "authority": "MCA", "mandatory": true},
    {"label": "Share Certificate", "dayOffset": 60, "description": "max 8 words", "status": "upcoming", "deadline": "Within 60 days", "authority": "Company", "mandatory": true},
    {"label": "Allotment Backstop", "dayOffset": 180, "description": "max 8 words", "status": "upcoming", "deadline": "Within 180 days", "authority": "RBI", "mandatory": true},
    {"label": "FLA Return", "dayOffset": 365, "description": "max 8 words", "status": "upcoming", "deadline": "July 15 annually", "authority": "RBI", "mandatory": true}
  ],
  "sources": ["max 3 items"],
  "ambiguityFlags": []
}
Include 6-8 timeline nodes ordered by dayOffset. Return ONLY the JSON.`;

  const phase3 = await callWithRetry(BASE_SYSTEM_PROMPT, phase3Prompt, 1000, "phase 3", log);

  // ── CALL 5: PHASE 4 — Risks & Next Steps ────────────────────────────────────
  const phase4Prompt = `${STRICT_BREVITY}Given this FDI scenario:
${scenario}

Analyze risks and next steps. Return ONLY valid JSON:
{
  "title": "Risks & Next Steps",
  "summary": "max 25 words",
  "keyRisks": [
    {"risk": "max 15 words describing risk", "severity": "high | medium | low"}
  ],
  "nextSteps": [
    {"step": "max 10 words", "timeframe": "e.g. Before signing term sheet"}
  ],
  "cannotDetermine": ["max 10 words each"],
  "lawyerNeededFor": ["max 10 words each, specify lawyer type"],
  "sources": [],
  "ambiguityFlags": []
}
Include 4-5 keyRisks, 5-6 nextSteps, 3-4 cannotDetermine, 3-4 lawyerNeededFor. Return ONLY the JSON.`;

  const phase4 = await callWithRetry(BASE_SYSTEM_PROMPT, phase4Prompt, 1000, "phase 4", log);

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
