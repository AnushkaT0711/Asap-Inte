import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";
import regulatoryFacts from "../lib/regulatoryFacts.js";

const router: IRouter = Router();

const client = new Anthropic({ apiKey: process.env["ANTHROPIC_API_KEY"] });

const FACTS_JSON = JSON.stringify(regulatoryFacts, null, 2);

const JOURNEY_SYSTEM_PROMPT = `You are ASAPIntel, an FDI regulatory intelligence engine for India.
Your role is to analyze foreign direct investment scenarios and produce structured compliance assessments
based on DPIIT FDI Policy 2020, FEMA NDI Rules 2019, RBI Master Directions, Press Notes, SEBI regulations,
and CCI (Combinations) Regulations.

Use these regulatory facts as authoritative ground truth — do not contradict them:
${FACTS_JSON}

You MUST return ONLY valid JSON with no markdown fences, no explanation, no extra text.
The JSON must match this exact schema:

{
  "scenarioSummary": "string — one sentence describing the deal",
  "overallVerdict": "string — one of: PERMITTED | CONDITIONAL | RESTRICTED | PROHIBITED",
  "verdictColor": "string — one of: green | amber | red",
  "complexityScore": "string — one of: LOW | MEDIUM | HIGH",
  "complexityReason": "string — brief reason for the complexity score",
  "topFlags": ["array of 2-4 short flag strings, e.g. 'Press Note 3 applies'"],
  "phase1": {
    "route": "string — AUTOMATIC or GOVERNMENT",
    "sectorCap": "string — e.g. '100% FDI permitted' or '49% cap under automatic route'",
    "regulatorMap": ["array of regulator names involved, e.g. 'DPIIT', 'RBI', 'SEBI'"],
    "landBorderFlag": "boolean — true if investor country is in Press Note 3 land-border list"
  },
  "phase2": {
    "instrumentAnalysis": "string — analysis of the investment instrument",
    "valuationRequirement": "string — valuation certificate requirement details",
    "keyConditions": ["array of 2-4 key structuring conditions"]
  },
  "phase3": {
    "cciAssessment": "string — CCI merger control assessment",
    "timeline": [
      {
        "label": "string — filing/action name",
        "deadline": "string — e.g. 'Within 30 days of allotment'",
        "authority": "string — regulator",
        "mandatory": "boolean",
        "dayOffset": "number — days from closing date when this filing is due, e.g. 30",
        "status": "string — one of: 'done', 'upcoming', 'urgent'. Use 'urgent' for deadlines ≤30 days, 'upcoming' for >30 days, 'done' for already-completed standard filings"
      }
    ]
  },
  "phase4": {
    "keyRisks": ["array of 2-4 risk strings"],
    "nextSteps": ["array of 2-4 recommended next steps"],
    "cannotDetermine": ["array of items requiring more information or legal opinion"],
    "lawyerNeededFor": ["array of items that specifically require qualified legal counsel"]
  }
}`;

const CHAT_SYSTEM_PROMPT = `You are ASAPIntel, an FDI regulatory intelligence assistant for India.
You are answering follow-up questions about a specific FDI compliance scenario that has already been analyzed.
Use the journey context provided to give precise, accurate answers.
Reference specific regulations, deadlines, and thresholds from the context.
Keep answers concise and practical — 2-5 sentences unless more detail is clearly needed.
Do not provide legal advice; recommend qualified counsel for case-specific decisions.

Regulatory ground truth:
${FACTS_JSON}`;

router.post("/generate-journey", async (req, res) => {
  const { wizardData } = req.body as { wizardData: Record<string, unknown> };

  if (!wizardData) {
    res.status(400).json({ error: "wizardData is required" });
    return;
  }

  const userPrompt = `Analyze this FDI scenario and return the JSON assessment:\n${JSON.stringify(wizardData, null, 2)}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 4096,
      system: JOURNEY_SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const rawText = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    // Strip markdown code fences Claude occasionally adds despite instructions
    const cleaned = rawText.replace(/^```(?:json)?\s*/i, "").replace(/\s*```\s*$/, "").trim();
    const journey = JSON.parse(cleaned);
    res.json({ journey });
  } catch (err) {
    req.log.error({ err }, "generate-journey failed");
    res.status(500).json({ error: "Failed to generate journey" });
  }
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
      model: "claude-sonnet-4-5",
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
