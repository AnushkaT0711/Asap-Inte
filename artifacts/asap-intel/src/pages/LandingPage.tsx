import { Navbar } from "@/components/Navbar";
import { Shield, AlertTriangle, DollarSign, Layers, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useState } from "react";
import { DisclaimerModal } from "@/components/DisclaimerModal";

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);

  const handleStartAssessment = () => {
    const accepted = localStorage.getItem("disclaimerAccepted");
    if (accepted === "true") {
      setLocation("/assess");
    } else {
      setIsDisclaimerOpen(true);
    }
  };

  const scrollToHowItWorks = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#07203F] w-full min-h-[88vh] flex items-center py-16">
          <div className="max-w-[680px] mx-auto px-6 md:px-12 w-full text-center">

            <span className="inline-block bg-white/12 text-white rounded-full text-[12px] px-4 py-[5px]">
              India FDI Compliance Intelligence
            </span>

            <h1 className="text-white mt-[18px]">
              Understand Your FDI Position<br/>
              <span className="text-[#D9AA90]">Before You Call a Lawyer.</span>
            </h1>

            <p className="mt-5 text-white/70 text-[17px] max-w-[560px] mx-auto leading-[1.65]">
              India's FDI framework spans FEMA, DPIIT, RBI, SEBI, CCI and sector regulators with no unified interface. ASAPIntel reasons across all of them and gives you a structured preliminary picture of your investment in under 5 minutes.
            </p>

            <div className="mt-11 flex flex-wrap gap-[14px] justify-center">
              <button
                onClick={handleStartAssessment}
                className="bg-[#A65E46] hover:bg-[#8B4F3B] text-white px-8 py-4 rounded-lg text-[16px] font-medium transition-colors"
                data-testid="hero-start-assessment"
              >
                Start Your Assessment &rarr;
              </button>
              <button
                onClick={scrollToHowItWorks}
                className="bg-transparent border border-white text-white px-8 py-4 rounded-lg text-[16px] font-medium hover:bg-white/10 transition-colors inline-flex items-center gap-2"
                data-testid="hero-how-it-works"
              >
                How It Works <ChevronDown size={16} />
              </button>
            </div>

            <p className="mt-[22px] text-white/45 text-[12px]">
              Reasoned against: DPIIT FDI Policy 2020 &middot; RBI Master Directions &middot; FEMA NDI Rules 2019 &middot; CCI Regulations 2024
            </p>

          </div>
        </section>

        {/* Stats Row */}
        <section className="bg-[#EBDED4] py-11 border-t border-[#D9AA90]">
          <div className="max-w-[1160px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">USD 81B</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">FDI into India FY2024-25 (DPIIT)</div>
              </div>
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">Under 5 min</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Average Analysis Time</div>
              </div>
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">6+</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Regulatory Bodies Cross-Referenced</div>
              </div>
              <div className="text-center">
                <div className="text-[20px] font-bold text-[#07203F] leading-tight pt-2">FEMA + DPIIT + RBI<br/>+ SEBI + CCI + Sector</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Regulators Covered</div>
              </div>
            </div>
            <p className="text-center text-[11px] text-[#7A6E66] mt-6">
              Source: DPIIT FDI Fact Sheet FY2024-25, PIB Release
            </p>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="bg-white py-[96px] px-6 md:px-12">
          <div className="max-w-[1000px] mx-auto text-center">
            <h4 className="text-[11px] uppercase tracking-[0.1em] text-[#7A6E66] font-semibold mb-3">HOW IT WORKS</h4>
            <h2 className="text-[#02000D] mb-4">Four steps to complete FDI clarity.</h2>
            <p className="text-[17px] text-[#7A6E66]">No law firm. No waiting weeks. Just structured regulatory intelligence.</p>

            <div className="mt-16 relative">
              <div className="hidden md:block absolute top-[32px] left-0 w-full h-px bg-[#D9AA90] -z-10"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-0">

                <div className="flex flex-col items-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBDED4] border-2 border-[#D9AA90] flex items-center justify-center text-[16px] font-bold text-[#07203F] mb-4 bg-white">
                    01
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">Enter Parameters</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Describe your investment — sector, structure, ownership %, investor origin. Takes under 2 minutes.
                  </p>
                </div>

                <div className="flex flex-col items-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBDED4] border-2 border-[#D9AA90] flex items-center justify-center text-[16px] font-bold text-[#07203F] mb-4 bg-white">
                    02
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">AI Scans 6 Regulators</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Our engine cross-references DPIIT FDI Policy, RBI Master Directions, SEBI, CCI, and sector-specific regulations simultaneously.
                  </p>
                </div>

                <div className="flex flex-col items-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBDED4] border-2 border-[#D9AA90] flex items-center justify-center text-[16px] font-bold text-[#07203F] mb-4 bg-white">
                    03
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">Walk Through Your FDI Journey</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Four interactive phases: entry eligibility, structuring, compliance timeline, next steps. Not a PDF — a living analysis specific to your deal.
                  </p>
                </div>

                <div className="flex flex-col items-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBDED4] border-2 border-[#D9AA90] flex items-center justify-center text-[16px] font-bold text-[#07203F] mb-4 bg-white">
                    04
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">Make an Informed Decision</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Know your route, your flags, your filing obligations, and exactly what you need a lawyer for — before you spend a rupee on legal fees.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Pain Point Cards Section */}
        <section className="bg-[#EBDED4] py-[80px] px-6 md:px-12">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="text-[#02000D] text-center mb-12">The problem ASAPIntel solves.</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0 }}
                className="bg-white rounded-[12px] p-8"
              >
                <AlertTriangle size={28} color="#EF4444" className="mb-4" />
                <h3 className="text-[20px] font-semibold text-[#02000D] mb-3">4 to 8 Weeks</h3>
                <p className="text-[14px] text-[#7A6E66] leading-relaxed">
                  The time a foreign investor waits for preliminary feasibility answers from cross-border legal counsel — before any substantive work begins.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-[12px] p-8"
              >
                <DollarSign size={28} color="#F59E0B" className="mb-4" />
                <h3 className="text-[20px] font-semibold text-[#02000D] mb-3">INR 1L to 5L</h3>
                <p className="text-[14px] text-[#7A6E66] leading-relaxed">
                  The cost of preliminary entry-route research through Tier 1 or Big Four advisory — before the investor has committed to anything.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-[12px] p-8"
              >
                <Layers size={28} color="#07203F" className="mb-4" />
                <h3 className="text-[20px] font-semibold text-[#02000D] mb-3">6+ Regulators</h3>
                <p className="text-[14px] text-[#7A6E66] leading-relaxed">
                  FEMA, DPIIT, RBI, SEBI, CCI, and sector-specific bodies with no unified interface and no consolidated answer.
                </p>
              </motion.div>

            </div>

            <p className="text-center text-[14px] text-[#7A6E66] mt-10 leading-relaxed">
              ASAPIntel eliminates the assembly cost. The judgment stays with your lawyers. We get you there faster.
            </p>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-[#07203F] py-20 px-6 md:px-12 text-center">
          <h2 className="text-white mb-3">Know your FDI position before you make the call.</h2>
          <p className="text-white/70 text-[17px] mb-8">
            Preliminary regulatory intelligence in under 5 minutes. Not legal advice. The starting point for a smarter conversation with your lawyer.
          </p>
          <button
            onClick={handleStartAssessment}
            className="bg-[#A65E46] hover:bg-[#8B4F3B] text-white px-8 py-4 rounded-lg text-[16px] font-medium transition-colors inline-flex items-center gap-2"
            data-testid="bottom-start-assessment"
          >
            Start Your Assessment &rarr;
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#02000D]">
        <div className="px-6 md:px-12 py-4 border-b border-white/10">
          <p className="text-white/40 text-[11px] text-center leading-[1.8] max-w-[1000px] mx-auto">
            DISCLAIMER: All analyses provided by ASAPIntel contain preliminary regulatory information based solely on user-provided inputs. No material on this platform constitutes legal advice. ASAPIntel is not a law firm. Always consult a qualified legal practitioner before making any compliance decision.
          </p>
        </div>
        <div className="px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-[#A65E46]" />
            <span className="text-white font-semibold text-[14px]">ASAPIntel</span>
          </div>
          <div className="text-white/40 text-[12px]">
            &copy; 2026 ASAPIntel Technologies Pvt. Ltd. All rights reserved.
          </div>
          <div className="text-white/50 text-[12px] flex gap-3">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      <DisclaimerModal open={isDisclaimerOpen} onOpenChange={setIsDisclaimerOpen} />
    </div>
  );
}
