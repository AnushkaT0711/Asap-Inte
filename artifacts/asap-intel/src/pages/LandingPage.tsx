import { Navbar } from "@/components/Navbar";
import { Shield, AlertTriangle, Lock } from "lucide-react";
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
              Refine Your FDI Radar<br/>
              <span className="text-[#D9AA90]">in 5 Minutes.</span>
            </h1>
            
            <p className="mt-5 text-white/70 text-[17px] max-w-[560px] mx-auto leading-[1.65]">
              India's first AI compliance platform for foreign investors, startups raising capital, and MNCs entering the Indian market. Powered by live DPIIT, RBI, SEBI, and CCI regulatory intelligence.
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
                className="bg-transparent border border-white text-white px-8 py-4 rounded-lg text-[16px] font-medium hover:bg-white/10 transition-colors"
                data-testid="hero-view-sample"
              >
                View Sample Report
              </button>
            </div>
            
            <p className="mt-[22px] text-white/45 text-[12px]">
              Powered by: DPIIT FDI Policy 2020 &middot; RBI Master Directions &middot; 15+ Press Notes &middot; CCI Regulations 2024
            </p>
            
          </div>
        </section>

        {/* Stats Row */}
        <section className="bg-[#EBDED4] py-11 border-t border-[#D9AA90]">
          <div className="max-w-[1160px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">₹80.6B</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">FDI into India FY2024-25</div>
              </div>
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">5 min</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Average Assessment Time</div>
              </div>
              <div className="text-center md:border-r border-[#D9AA90]">
                <div className="text-[38px] font-bold text-[#07203F]">6+</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Regulatory Bodies Covered</div>
              </div>
              <div className="text-center">
                <div className="text-[38px] font-bold text-[#07203F]">500+</div>
                <div className="text-[13px] text-[#7A6E66] font-medium mt-1">Assessments Completed</div>
              </div>
            </div>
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
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">Receive Your Report</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Get a structured 12-point compliance assessment with risk ratings, conditions, filing deadlines, and full source citations.
                  </p>
                </div>
                
                <div className="flex flex-col items-center px-4">
                  <div className="w-16 h-16 rounded-full bg-[#EBDED4] border-2 border-[#D9AA90] flex items-center justify-center text-[16px] font-bold text-[#07203F] mb-4 bg-white">
                    04
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#02000D] mb-2 text-center">Take Action</h3>
                  <p className="text-[14px] text-[#7A6E66] text-center leading-relaxed">
                    Download the PDF, ask follow-up questions via AI, or connect with our Verified Law Partners for execution support.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-[#07203F] py-20 px-6 md:px-12 text-center">
          <h2 className="text-white mb-3">Your first assessment is free.</h2>
          <p className="text-white/70 text-[17px] mb-8">No credit card required. Regulatory clarity in 5 minutes.</p>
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
            DISCLAIMER: All reports and analyses provided by Asap Intel contain preliminary regulatory information based solely on user-provided inputs. No material on this platform constitutes legal advice. Asap Intel is not a law firm. Always consult a qualified legal practitioner before making any compliance decision.
          </p>
        </div>
        <div className="px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Shield size={18} className="text-[#A65E46]" />
            <span className="text-white font-semibold text-[14px]">Asap Intel</span>
          </div>
          <div className="text-white/40 text-[12px]">
            &copy; 2026 Asap Intel Technologies Pvt. Ltd. All rights reserved.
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
