const regulatoryFacts = {
  cciDealValueThreshold: {
    amountINRCr: 2000,
    approxUSD: "240M",
    note: "Deal Value Threshold under CCI (Combinations) Regulations, effective September 2024.",
  },
  fcGPR: {
    deadlineDays: 30,
    from: "date of share allotment",
    filedOn: "RBI FIRMS portal",
  },
  allotmentBackstop: {
    deadlineDays: 180,
    from: "date funds are received in India",
    note: "FEMA NDI Rules 2019",
  },
  flaAnnualReturn: {
    dueDate: "July 15",
    frequency: "annual",
    note: "Foreign Liabilities and Assets return on RBI FIRMS.",
  },
  valuationCertificate: {
    validityDays: 90,
    certifiedBy: "SEBI-registered merchant banker or Chartered Accountant",
  },
  pressNote3LandBorderCountries: [
    "China",
    "Pakistan",
    "Bangladesh",
    "Nepal",
    "Bhutan",
    "Myanmar",
    "Afghanistan",
  ],
  pressNote2_2026Exception: {
    note: "Press Note 2 (2026 Series) introduced a beneficial-ownership and non-control exception to PN3 (2020). Whether a specific investor qualifies depends on beneficial ownership structure and must be flagged as requiring case-specific legal review.",
  },
} as const;

export default regulatoryFacts;
