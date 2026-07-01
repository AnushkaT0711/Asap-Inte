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
    instrumentAnalysis:
      "CCPS (Compulsorily Convertible Preference Shares) is a valid capital instrument under FEMA NDI Rules 2019. It is classified as equity for FDI reporting purposes. Conversion price must be locked at issuance and comply with FEMA pricing guidelines.",
    valuationRequirement:
      "A valuation certificate from a SEBI-registered Merchant Banker or Chartered Accountant using DCF or a comparable internationally accepted methodology is mandatory. The certificate must be valid (typically 90 days) as of the date of allotment.",
    keyConditions: [
      "Issue price of CCPS must be at or above Fair Market Value as certified by a SEBI-registered Merchant Banker",
      "Conversion ratio and terms must be fixed at time of issuance — no floating rate conversion permitted",
      "FC-GPR (Form for reporting foreign inward remittance) must be filed within 30 days of allotment on RBI FIRMS portal",
      "Downstream investment rules apply if the Indian investee entity subsequently invests in another Indian entity",
    ],
  },
  phase3: {
    cciAssessment:
      "Deal value of USD 6M is below the CCI notification threshold (INR 2,000 Cr combined assets or INR 6,000 Cr combined turnover). CCI pre-approval is not required for this transaction.",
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
      "Missing the 30-day FC-GPR deadline triggers FEMA compounding penalties calculated on the amount of foreign investment",
      "Valuation certificate expiry before allotment date invalidates the pricing compliance — a fresh certificate is required",
      "If fintech activity includes payment aggregation, a separate RBI Payment Aggregator licence application will be required regardless of FDI approval",
      "CCPS conversion terms that embed optionality (investor put options) may be re-characterised as debt under FEMA, requiring restructuring",
    ],
    nextSteps: [
      "Engage a qualified Indian corporate law firm with FEMA and capital markets expertise immediately",
      "Obtain a fresh valuation certificate from a SEBI-registered Merchant Banker before allotment",
      "Prepare FC-GPR documentation package: share allotment resolution, valuation certificate, KYC of foreign investor, FIRC copy",
      "Assess whether the fintech business activity triggers RBI PA/PG licensing — engage RBI counsel in parallel",
    ],
    cannotDetermine: [
      "Whether specific fintech activity constitutes 'payment aggregation' under RBI PA Guidelines 2020 — requires detailed product-level legal review",
      "Exact compounding penalty quantum if FC-GPR deadline is missed — depends on RBI Compounding Authority assessment",
      "Whether the CCPS conversion terms will survive FEMA scrutiny without restructuring — requires legal opinion on instrument design",
    ],
    lawyerNeededFor: [
      "Drafting CCPS subscription agreement and shareholders agreement with FEMA-compliant terms",
      "Filing and tracking FC-GPR on RBI FIRMS portal",
      "Advising on RBI Payment Aggregator licensing obligations for the fintech business",
      "Structuring downstream investment compliance if the investee will make further Indian investments",
    ],
  },
};
