import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Check, FileText, Globe, Users, ChevronRight, Scale, Shield } from "lucide-react";
import { motion } from "framer-motion";

function HowItWorksStep({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-8 h-8 rounded-full bg-[#A65E46] text-white flex items-center justify-center font-bold text-[14px] shrink-0 mt-0.5">
        {n}
      </div>
      <div>
        <p className="text-[16px] font-semibold text-[#02000D] mb-1">{title}</p>
        <p className="text-[14px] text-[#7A6E66] leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

function BenefitItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check size={15} className="text-[#10B981] mt-0.5 shrink-0" />
      <span className="text-[14px] text-[#4A4540] leading-snug">{text}</span>
    </li>
  );
}

function EligibilityCard({ icon: Icon, title, body }: { icon: React.ComponentType<{ size?: number; className?: string }>; title: string; body: string }) {
  return (
    <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
      <Icon size={22} className="text-[#07203F] mb-3" />
      <h3 className="text-[15px] font-semibold text-[#07203F] mb-2">{title}</h3>
      <p className="text-[13px] text-[#7A6E66] leading-relaxed">{body}</p>
    </div>
  );
}

export default function AdvisoryFirmsPage() {
  const [form, setForm] = useState({
    firmName: "",
    contactName: "",
    contactEmail: "",
    website: "",
    barCouncil: "",
    practiceAreas: "",
    cities: "",
    yearsExperience: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="bg-[#07203F] py-20 px-6 md:px-12">
        <div className="max-w-[760px] mx-auto">
          <span className="inline-block bg-white/12 text-white rounded-full text-[12px] px-4 py-[5px] mb-5">
            For Advisory Firms
          </span>
          <h1 className="text-white mb-5 max-w-[640px]">
            List Your Firm as a Verified FDI Law Partner
          </h1>
          <p className="text-white/70 text-[17px] max-w-[580px] leading-[1.7] mb-8">
            ASAPIntel connects investors who have completed a preliminary FDI analysis with qualified legal counsel. Verified partners appear on the journey output page — at the exact moment investors are ready to engage professional support.
          </p>
          <a
            href="#apply"
            className="inline-flex items-center gap-2 bg-[#A65E46] text-white text-[15px] font-semibold px-7 py-3.5 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
          >
            Apply for Listing <ChevronRight size={16} />
          </a>
        </div>
      </section>

      {/* ── How It Works ──────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#F4F0EC]">
        <div className="max-w-[760px] mx-auto">
          <h4 className="text-[11px] uppercase tracking-[0.1em] text-[#7A6E66] font-semibold mb-3">HOW IT WORKS</h4>
          <h2 className="text-[#02000D] mb-10">From analysis to instruction in three steps.</h2>

          <div className="space-y-8">
            <HowItWorksStep
              n={1}
              title="Investor completes a preliminary FDI analysis"
              body="An investor uses ASAPIntel to understand their entry route, sector cap, structuring requirements, and compliance obligations — before engaging counsel."
            />
            <HowItWorksStep
              n={2}
              title="Your firm appears on their journey output"
              body="Verified Law Partners are surfaced at the end of every relevant journey — matched to the investor's sector, structure, and regulatory complexity. Your profile shows practice areas, city, and expected response time."
            />
            <HowItWorksStep
              n={3}
              title="Investor contacts you directly"
              body="Investors reach out with context — they already understand their FDI scenario. Engagements start from a higher baseline, reducing early-stage advisory time on both sides."
            />
          </div>
        </div>
      </section>

      {/* ── What's Included + Pricing ─────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-[900px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

            <div>
              <h2 className="text-[#02000D] mb-6">What your listing includes.</h2>
              <ul className="space-y-3">
                <BenefitItem text="Firm profile on every matching journey output page" />
                <BenefitItem text="Practice areas and FDI specialisms displayed to investors" />
                <BenefitItem text="City and expected response time shown alongside your listing" />
                <BenefitItem text="Verified Partner badge on your profile" />
                <BenefitItem text="Sector and structure matching — your firm appears only on relevant analyses" />
                <BenefitItem text="Direct investor contact — no intermediary workflow" />
                <BenefitItem text="Annual listing review with profile update option" />
              </ul>

              <div className="mt-8 bg-[#F4F0EC] border border-[#E8E0D8] rounded-xl p-5">
                <p className="text-[13px] text-[#7A6E66] leading-relaxed">
                  <span className="font-semibold text-[#02000D]">No per-referral fees. No success commissions.</span>{" "}
                  Your annual listing fee covers everything. Investors contact your firm directly — ASAPIntel is not involved in the engagement.
                </p>
              </div>
            </div>

            <div className="bg-white border-2 border-[#07203F] rounded-2xl p-8 shadow-lg">
              <p className="text-[11px] font-bold text-[#7A6E66] uppercase tracking-widest mb-3">Annual Listing</p>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-[42px] font-bold text-[#02000D] leading-none">₹1,26,000</span>
              </div>
              <p className="text-[13px] text-[#7A6E66] mb-6">per year &middot; billed annually &middot; inclusive of all taxes</p>

              <div className="border-t border-[#F0ECE8] mb-6" />

              <ul className="space-y-2.5 mb-7">
                <BenefitItem text="12-month listing on all matching journey pages" />
                <BenefitItem text="Profile setup assistance from the ASAPIntel team" />
                <BenefitItem text="Listing goes live within 5 working days of approval" />
                <BenefitItem text="Annual profile refresh at renewal" />
              </ul>

              <a
                href="#apply"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#A65E46] text-white text-[14px] font-semibold py-3 rounded-[10px] hover:bg-[#8B4F3B] transition-colors"
              >
                Apply for Listing
              </a>

              <p className="text-[12px] text-[#7A6E66] text-center mt-3">
                Listing is subject to eligibility review and approval.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── Eligibility ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 bg-[#F4F0EC]">
        <div className="max-w-[900px] mx-auto">
          <h2 className="text-[#02000D] mb-3">Eligibility criteria.</h2>
          <p className="text-[16px] text-[#7A6E66] mb-10 max-w-[600px]">
            ASAPIntel lists firms with demonstrated experience in cross-border India FDI transactions. All applications are reviewed before listing goes live.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0 }}>
              <EligibilityCard
                icon={Scale}
                title="Bar Council Registration"
                body="Firm must be registered with the relevant State Bar Council or Bar Council of India. Individual advocates practising under a firm name are eligible."
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <EligibilityCard
                icon={Globe}
                title="FDI / FEMA Practice"
                body="At least 3 years of active practice in cross-border FDI, FEMA, or foreign investment transactions. Experience with DPIIT approval processes preferred."
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <EligibilityCard
                icon={Users}
                title="Client Reference"
                body="At least one verifiable client reference for a completed inbound FDI transaction, or publication of FDI-related regulatory commentary in the last 24 months."
              />
            </motion.div>
          </div>

          <div className="mt-8 bg-white border border-[#E8E0D8] rounded-xl p-5 flex items-start gap-3">
            <FileText size={16} className="text-[#7A6E66] mt-0.5 shrink-0" />
            <p className="text-[13px] text-[#7A6E66] leading-relaxed">
              Listing approval is at ASAPIntel's sole discretion. We reserve the right to decline or remove listings that do not meet quality standards. Listing does not imply endorsement of the firm or its legal advice by ASAPIntel.
            </p>
          </div>
        </div>
      </section>

      {/* ── Application Form ──────────────────────────────────────────── */}
      <section id="apply" className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-[680px] mx-auto">
          <h2 className="text-[#02000D] mb-3">Apply for a listing.</h2>
          <p className="text-[16px] text-[#7A6E66] mb-10">
            Complete the form below. We will review your application and respond within 5 working days.
          </p>

          {submitted ? (
            <div className="bg-[#D1FAE5] border border-[#6EE7B7] rounded-xl p-10 text-center">
              <div className="w-12 h-12 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={22} className="text-white" />
              </div>
              <h3 className="text-[20px] font-semibold text-[#065F46] mb-2">Application received</h3>
              <p className="text-[14px] text-[#047857] max-w-[380px] mx-auto leading-relaxed">
                Thank you. We will review your application and contact you at the email provided within 5 working days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Firm Name *</label>
                  <input
                    name="firmName"
                    value={form.firmName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Krishnamurthy & Associates"
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Contact Name *</label>
                  <input
                    name="contactName"
                    value={form.contactName}
                    onChange={handleChange}
                    required
                    placeholder="Full name"
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Contact Email *</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={form.contactEmail}
                    onChange={handleChange}
                    required
                    placeholder="you@firm.com"
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Firm Website</label>
                  <input
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    placeholder="https://yourfirm.com"
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Bar Council Registration No. *</label>
                  <input
                    name="barCouncil"
                    value={form.barCouncil}
                    onChange={handleChange}
                    required
                    placeholder="State Bar Council / BCI number"
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Years in FDI / FEMA Practice *</label>
                  <select
                    name="yearsExperience"
                    value={form.yearsExperience}
                    onChange={handleChange}
                    required
                    className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors bg-white"
                  >
                    <option value="">Select range</option>
                    <option value="3-5">3–5 years</option>
                    <option value="6-10">6–10 years</option>
                    <option value="11-20">11–20 years</option>
                    <option value="20+">20+ years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">FDI / FEMA Practice Areas *</label>
                <input
                  name="practiceAreas"
                  value={form.practiceAreas}
                  onChange={handleChange}
                  required
                  placeholder="e.g. FEMA, DPIIT approvals, RBI compounding, Fintech FDI"
                  className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Cities of Practice *</label>
                <input
                  name="cities"
                  value={form.cities}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Mumbai, New Delhi, Bangalore"
                  className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Additional Notes</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about notable FDI transactions, published work, or other relevant information."
                  className="w-full px-3 py-2.5 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-[10px] bg-[#A65E46] text-white text-[14px] font-semibold hover:bg-[#8B4F3B] transition-colors"
              >
                Submit Application
              </button>

              <p className="text-[12px] text-[#7A6E66] text-center">
                By submitting this form, you agree that ASAPIntel may contact you regarding your listing application. We do not share your details with third parties.
              </p>

            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#02000D] px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 mt-auto">
        <div className="flex items-center gap-2">
          <Shield size={18} className="text-[#A65E46]" />
          <span className="text-white font-semibold text-[14px]">ASAPIntel</span>
        </div>
        <div className="text-white/40 text-[12px]">&copy; 2026 ASAPIntel Technologies Pvt. Ltd.</div>
        <div className="text-white/50 text-[12px] flex gap-3">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <span>&middot;</span>
          <a href="/pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>
      </footer>
    </div>
  );
}
