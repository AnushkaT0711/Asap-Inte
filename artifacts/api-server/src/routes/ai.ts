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

IMPORTANT: Be thorough and detailed in every field. This analysis replaces a 4-8 week legal consultation costing INR 1-5 lakhs. The user expects depth, not brevity. Specifically:
- scenarioSummary: 2-3 sentences, not one line
- Every summary field in each phase: minimum 3-4 sentences explaining the specific implications for THIS scenario
- routeExplanation: explain WHY this route applies, cite the specific policy paragraph, and note any conditions
- sectorCap.notes: explain the cap history, any recent changes, and what happens if the investor wants to increase stake later
- Each regulatorMap entry: explain specifically what that regulator will require from THIS investor, not generic descriptions
- instrumentAnalysis fields: explain FEMA classification implications, pricing methodology details, and common pitfalls
- valuationRequirement.note: explain the 90-day validity trap and coordination with allotment timing
- keyConditions: include at minimum 4-6 conditions, each with a detailed explanation paragraph
- timeline: include at minimum 6 nodes covering every material filing obligation
- keyRisks: include at minimum 4-5 risks, each with a detailed paragraph explaining the specific risk for this scenario and what could go wrong
- nextSteps: include at minimum 5-6 concrete steps with realistic timeframes
- cannotDetermine: include at minimum 3-4 items that genuinely require human legal judgment for this specific scenario
- lawyerNeededFor: be specific about what type of lawyer and for what exact purpose
- sources: cite specific document names and paragraph numbers, not vague references
- ambiguityFlags: include at least 1-2 per phase where genuine interpretive uncertainty exists

For keyConditions, include conditions across ALL applicable regulators, not just FEMA. If RBI licensing applies, include it. If SEBI reporting applies, include it. If Companies Act compliance applies, include it.

You MUST return ONLY valid JSON with no markdown fences, no explanation, no extra text.
The JSON must match this exact schema:

{
  "scenarioSummary": "string — 2-3 sentences describing the deal and its primary regulatory significance",
  "overallVerdict": "string — one of: PERMITTED | CONDITIONAL | RESTRICTED | PROHIBITED",
  "verdictColor": "string — one of: green | amber | red",
  "complexityScore": "string — one of: LOW | MEDIUM | HIGH",
  "complexityReason": "string — brief reason for the complexity score",
  "topFlags": ["array of 2-4 short flag strings, e.g. 'Press Note 3 applies'"],
  "phase1": {
    "route": "string — AUTOMATIC or GOVERNMENT",
    "sectorCap": "string — detailed explanation of the applicable cap, its history, and implications for future stake increases",
    "regulatorMap": ["array of regulator names involved, e.g. 'DPIIT', 'RBI', 'SEBI'"],
    "landBorderFlag": "boolean — true if investor country is in Press Note 3 land-border list"
  },
  "phase2": {
    "instrumentAnalysis": "string — detailed analysis of the investment instrument including FEMA classification, pricing implications, and common pitfalls",
    "valuationRequirement": "string — detailed valuation certificate requirements including the 90-day validity trap and allotment timing coordination",
    "keyConditions": ["array of 4-6 key structuring conditions, each a detailed sentence covering ALL applicable regulators"]
  },
  "phase3": {
    "cciAssessment": "string — detailed CCI merger control assessment including specific thresholds and reasoning",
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
    "keyRisks": ["array of 4-5 risk strings, each a detailed paragraph explaining the specific risk for this scenario"],
    "nextSteps": ["array of 5-6 concrete next steps with realistic timeframes"],
    "cannotDetermine": ["array of 3-4 items that genuinely require human legal judgment for this specific scenario"],
    "lawyerNeededFor": ["array of items specifying the type of lawyer needed and exact purpose"]
  }
}

The timeline array must contain 6 to 10 nodes covering every materially relevant filing and compliance step for this specific scenario, ordered by dayOffset. Include: Day 0 (funds received), FC-GPR (Day 30), PAS-3 (Day 30), share certificate (Day 60), allotment backstop (Day 180), and any sector-specific filings. For annual obligations, include FLA (July 15 annually, use dayOffset 365).

CRITICAL: Your response must be valid, complete JSON. Keep string values concise - use 1-2 sentences per field, not paragraphs. The entire JSON must fit within 12,000 tokens. Prioritize completeness of the JSON structure over length of individual text fields. If you are running long, shorten your text values rather than omitting fields.`;

const CHAT_SYSTEM_PROMPT = `You are ASAPIntel, an FDI regulatory intelligence assistant for India.
You are answering follow-up questions about a specific FDI compliance scenario that has already been analyzed.
Use the journey context provided to give precise, accurate answers.
Reference specific regulations, deadlines, and thresholds from the context.
Keep answers concise and practical — 2-5 sentences unless more detail is clearly needed.
Do not provide legal advice; recommend qualified counsel for case-specific decisions.

Regulatory ground truth:
${FACTS_JSON}`;

router.post("/generate-journey", async (req, res) => {
  req.setTimeout(180000); // 3 minutes
  res.setTimeout(180000);
  const { wizardData } = req.body as { wizardData: Record<string, unknown> };

  if (!wizardData) {
    res.status(400).json({ error: "wizardData is required" });
    return;
  }

  const userPrompt = `Analyze this FDI scenario and return the JSON assessment:\n${JSON.stringify(wizardData, null, 2)}`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 16000,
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
