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
        <section className="bg-[#07203F] w-full min-h-[88vh] flex items-center pt-8 pb-16">
          <div className="max-w-[1160px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <div className="pt-8 md:pt-[100px]">
              <span className="inline-block bg-white/12 text-white rounded-full text-[12px] px-4 py-[5px]">
                India FDI Compliance Intelligence
              </span>
              
              <h1 className="text-white mt-[18px]">
                Refine Your FDI Radar<br/>
                <span className="text-[#D9AA90]">in 5 Minutes.</span>
              </h1>
              
              <p className="mt-5 text-white/70 text-[17px] max-w-[490px] leading-[1.65]">
                India's first AI compliance platform for foreign investors, startups raising capital, and MNCs entering the Indian market. Powered by live DPIIT, RBI, SEBI, and CCI regulatory intelligence.
              </p>
              
              <div className="mt-11 flex flex-wrap gap-[14px]">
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

            <div className="flex items-center justify-center md:pt-20">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="bg-white rounded-2xl p-7 shadow-[0_24px_64px_rgba(0,0,0,0.35)] w-full max-w-[360px]"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] uppercase text-[#7A6E66] font-medium tracking-wider">ASAP INTEL</span>
                  <span className="text-[10px] text-[#A65E46] font-medium tracking-wider">ASAP-2026-0847</span>
                </div>
                
                <div className="bg-[#EBDED4] rounded-md px-2.5 py-1 text-[12px] text-[#3D3630] font-medium inline-block mb-4">
                  🇸🇬 Singapore PE Fund &rarr; Fintech &middot; 40% CCPS
                </div>
                
                <div className="h-px bg-[#E8E0D8] w-full mb-4"></div>
                
                <div className="mb-4">
                  <span className="text-[10px] uppercase text-[#7A6E66] tracking-wider font-medium block">COMPLEXITY SCORE</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[26px] font-bold text-[#D97706]">HIGH</span>
                    <AlertTriangle size={20} className="text-[#D97706]" />
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
                    <span className="text-[13px] text-[#3D3630]">Route: Automatic Route Eligible</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
                    <span className="text-[13px] text-[#3D3630]">FEMA Conditions: 3 Apply</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#EF4444]"></div>
                    <span className="text-[13px] text-[#3D3630]">RBI NBFC Flag: Review Required</span>
                  </div>
                </div>

                <div className="h-[56px] bg-[#F8F6F4] rounded-md relative overflow-hidden flex items-center justify-center border border-[#E8E0D8]/50">
                  <div className="absolute inset-0 backdrop-blur-[4px] bg-white/40"></div>
                  <div className="relative z-10 flex items-center gap-1.5">
                    <Lock size={12} className="text-[#A65E46]" />
                    <span className="text-[#A65E46] text-[11px] font-medium">Sign in to unlock full report</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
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
