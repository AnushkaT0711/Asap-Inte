import type { JourneyData } from "@/context/AppContext";

export const goldenPathJourney: JourneyData = {
  scenarioSummary:
    "Singapore-based PE fund investing 40% in an Indian fintech company via CCPS under the automatic route",
  overallVerdict: "PERMITTED",
  verdictColor: "green",
  complexityScore: "MEDIUM",
  complexityReason:
    "Standard automatic route with RBI licensing considerations for fintech sector",
  topFlags: [
    "Automatic Route — no government approval required",
    "RBI NBFC / Payment Aggregator licensing may apply separately",
    "FC-GPR must be filed within 30 days of allotment on RBI FIRMS portal",
    "Valuation certificate from SEBI-registered Merchant Banker required before allotment",
  ],
  phase1: {
    route: "Automatic",
    sectorCap: {
      maxAllowed: "100%",
      proposed: "40%",
      status: "Within Cap",
      statusColor: "green",
      notes: "100% permitted under automatic route; proposed 40% is well within cap.",
    },
    regulatorMap: [
      { name: "DPIIT", applicable: true },
      { name: "RBI / FEMA", applicable: true },
      { name: "SEBI", applicable: true },
      { name: "CCI", applicable: false },
      { name: "Sector Regulator", applicable: false },
    ],
    landBorderFlag: false,
  },
  phase2: {
    instrumentAnalysis: {
      chosenInstrument: "CCPS (Compulsorily Convertible Preference Shares)",
      femaClassification: "Classified as equity under FEMA NDI Rules 2019",
      pricingRule: "Must be at or above Fair Market Value at issuance",
      validityNote: "Conversion terms must be fixed at issuance; no floating rate",
    },
    valuationRequirement: {
      required: true,
      certifiedBy: "SEBI-registered Merchant Banker or CA",
      methodology: "DCF or internationally accepted comparable methodology",
      validityDays: 90,
      note: "Certificate must be valid as of allotment date; coordinate timing carefully",
    },
    keyConditions: [
      { title: "FMV pricing compliance", severity: "required", detail: "Issue price of CCPS must be at or above Fair Market Value as certified by a SEBI-registered Merchant Banker" },
      { title: "Fixed conversion terms", severity: "required", detail: "Conversion ratio and terms must be fixed at time of issuance — no floating rate conversion permitted" },
      { title: "FC-GPR filing", severity: "required", detail: "FC-GPR must be filed within 30 days of allotment on RBI FIRMS portal" },
      { title: "Downstream investment rules", severity: "conditional", detail: "Downstream investment rules apply if the Indian investee entity subsequently invests in another Indian entity" },
    ],
  },
  phase3: {
    cciAssessment: {
      applicable: false,
      verdict: "Below Threshold",
      verdictColor: "green",
      explanation: "Deal value of USD 6M is below CCI notification threshold; no pre-approval required",
    },
    timeline: [
      {
        label: "Funds Received",
        deadline: "Day 0 — capital remitted to Indian AD bank",
        authority: "AD Category-I Bank",
        mandatory: true,
        dayOffset: 0,
        status: "done",
      },
      {
        label: "FC-GPR Filing",
        deadline: "Within 30 days of allotment on RBI FIRMS portal",
        authority: "Reserve Bank of India",
        mandatory: true,
        dayOffset: 30,
        status: "urgent",
      },
      {
        label: "PAS-3 Return of Allotment",
        deadline: "Within 30 days of allotment to MCA",
        authority: "Ministry of Corporate Affairs",
        mandatory: true,
        dayOffset: 30,
        status: "urgent",
      },
      {
        label: "Annual Return (FLA)",
        deadline: "By 15 July each year on RBI FLAIR portal",
        authority: "Reserve Bank of India",
        mandatory: true,
        dayOffset: 365,
        status: "upcoming",
      },
    ],
  },
  phase4: {
    keyRisks: [
      { risk: "Missing FC-GPR 30-day deadline triggers FEMA compounding penalties", severity: "high" },
      { risk: "Valuation certificate expiry before allotment invalidates pricing compliance", severity: "high" },
      { risk: "Fintech payment aggregation activity may require separate RBI PA licence", severity: "medium" },
      { risk: "CCPS put options may be re-characterised as debt under FEMA", severity: "medium" },
    ],
    nextSteps: [
      { step: "Engage Indian corporate law firm with FEMA expertise", timeframe: "Immediately" },
      { step: "Obtain valuation certificate from SEBI-registered Merchant Banker", timeframe: "Before allotment" },
      { step: "Prepare FC-GPR documentation package (allotment resolution, valuation cert, KYC, FIRC)", timeframe: "Within 30 days of allotment" },
      { step: "Assess whether fintech activity triggers RBI PA/PG licensing", timeframe: "Before signing term sheet" },
    ],
    cannotDetermine: [
      "Whether specific fintech activity constitutes payment aggregation under RBI PA Guidelines 2020",
      "Exact compounding penalty quantum if FC-GPR deadline is missed",
      "Whether CCPS conversion terms will survive FEMA scrutiny without restructuring",
    ],
    lawyerNeededFor: [
      "Drafting CCPS subscription agreement and shareholders agreement with FEMA-compliant terms",
      "Filing and tracking FC-GPR on RBI FIRMS portal",
      "Advising on RBI Payment Aggregator licensing obligations for the fintech business",
      "Structuring downstream investment compliance if the investee will make further Indian investments",
    ],
  },
};
