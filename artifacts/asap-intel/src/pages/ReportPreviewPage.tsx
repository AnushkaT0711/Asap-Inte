import { AlertCircle, CheckCircle, Lock } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SiGoogle } from "react-icons/si";
import { Shield } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { useLocation } from "wouter";
import { buildDealSummary, getTodayFormatted } from "@/lib/dealSummary";

export default function ReportPreviewPage() {
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const { setAuth, wizardData } = useAppContext();
  const [, setLocation] = useLocation();
  const dealSummary = buildDealSummary(wizardData);
  const todayStr = getTodayFormatted();

  const handleSignUp = () => {
    setAuth({
      isLoggedIn: true,
      userName: "Prashant Sharma",
      userEmail: "prashant@example.com"
    });
    setLocation("/pricing");
  };

  return (
    <div className="min-h-[100dvh] bg-white relative pb-20">
      {/* Disclaimer Banner */}
      <div className="sticky top-0 z-40 bg-[#FEF9F0] border-b border-[#D9AA90] py-2.5 px-6 flex items-center gap-2 w-full justify-center text-center">
        <AlertCircle size={14} className="text-[#A65E46] shrink-0" />
        <span className="text-[12px] text-[#5C4A3A]">
          Preliminary Intelligence Only — This analysis is based solely on user-provided inputs and does not constitute legal advice in any form or manner. Consult a qualified legal practitioner before making any decisions.
        </span>
      </div>

      <div className="max-w-[1080px] mx-auto px-6 mt-5">
        
        {/* Header Card */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-[#02000D] text-[24px] font-semibold">FDI Assessment</h2>
            <p className="text-[#7A6E66] text-[13px] mt-1">Reference ASAP-2026-0847 &middot; Generated {todayStr}</p>
          </div>
          <div className="bg-[#EBDED4] rounded-lg px-3.5 py-1.5 text-[13px] text-[#3D3630] font-medium">
            {dealSummary}
          </div>
        </div>

        {/* Complexity Score */}
        <div className="bg-[#FFFBEB] border border-[#FCD34D] border-l-4 border-l-[#F59E0B] rounded-xl p-5 px-6 mt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#7A6E66] font-medium">COMPLIANCE COMPLEXITY SCORE</div>
            <div className="text-[30px] font-bold text-[#D97706] mt-0.5">HIGH</div>
          </div>
          <div className="text-[13px] text-[#D97706] font-medium bg-white/50 px-3 py-1.5 rounded border border-[#FCD34D]/50">
            3 Regulatory Considerations Detected — 1 Requiring Priority Attention
          </div>
        </div>

        {/* SECTION 1 - Visible */}
        <div className="bg-white border border-[#E8E0D8] rounded-xl p-6 mt-4 relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-[#10B981]" />
              <h3 className="text-[18px] font-medium text-[#02000D]">Route Determination</h3>
            </div>
            <div className="bg-[#D1FAE5] text-[#065F46] rounded-full px-3 py-0.5 text-[12px] font-medium">
              AUTOMATIC ROUTE
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-[#10B981]/10 flex items-center justify-center shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-[#10B981]"></div>
              </div>
              <p className="text-[14px] text-[#3D3630] leading-relaxed">
                Investment qualifies for Automatic Route under DPIIT FDI Policy 2020 — no prior government approval required.
              </p>
            </div>
            
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-[#F59E0B]/10 flex items-center justify-center shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-[#F59E0B]"></div>
              </div>
              <p className="text-[14px] text-[#3D3630] leading-relaxed">
                <span className="font-semibold text-[#D97706]">NBFC Activity Flag</span> — Payment aggregator classification may require separate RBI licensing. Full analysis in Section 3.
              </p>
            </div>
          </div>

          <div className="bg-[#F8F6F4] border-l-2 border-l-[#D9AA90] px-3.5 py-2.5 rounded-r-md mt-6">
            <p className="text-[12px] text-[#7A6E66]">
              <span className="font-medium">Source:</span> DPIIT Consolidated FDI Policy 2020, Para 5.2.1 &middot; Press Note 3 (2020 Series) &middot; Press Note 2 (2026 Series)
            </p>
          </div>
        </div>

        {/* Locked Area */}
        <div className="relative mt-4 rounded-xl overflow-hidden border border-[#E8E0D8]">
          <div className="blur-[6px] opacity-40 select-none p-6 space-y-6 bg-white pointer-events-none">
            
            <div>
              <h3 className="text-[18px] font-medium text-[#02000D] mb-4 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gray-200"></div> Sectoral Cap Analysis
              </h3>
              <div className="h-20 bg-gray-100 rounded-md w-full"></div>
            </div>

            <div>
              <h3 className="text-[18px] font-medium text-[#02000D] mb-4 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gray-200"></div> FEMA Compliance Conditions (RBI)
              </h3>
              <div className="h-32 bg-gray-100 rounded-md w-full"></div>
            </div>

            <div>
              <h3 className="text-[18px] font-medium text-[#02000D] mb-4 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gray-200"></div> Post-Investment Filing Obligations
              </h3>
              <div className="h-24 bg-gray-100 rounded-md w-full"></div>
            </div>

            <div>
              <h3 className="text-[18px] font-medium text-[#02000D] mb-4 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-gray-200"></div> Risk Rating Summary
              </h3>
              <div className="h-16 bg-gray-100 rounded-md w-full"></div>
            </div>

          </div>

          <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center mb-4">
              <Lock size={36} className="text-[#07203F]" />
            </div>
            <h3 className="text-[20px] font-semibold text-[#02000D]">Unlock Your Complete FDI Analysis</h3>
            <p className="text-[15px] text-[#7A6E66] max-w-[380px] mt-2 leading-relaxed">
              Access the full 12-point compliance analysis including sectoral cap analysis, FEMA filing obligations, CCI assessment, and source citations.
            </p>
            
            <div className="mt-5 space-y-2 text-left">
              <div className="flex items-center gap-2 text-[14px] text-[#3D3630]">
                <CheckCircle size={16} className="text-[#10B981]" /> Sectoral cap breakdown across DPIIT, RBI, SEBI
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#3D3630]">
                <CheckCircle size={16} className="text-[#10B981]" /> Exact filing deadlines with calendar dates
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#3D3630]">
                <CheckCircle size={16} className="text-[#10B981]" /> Source citations for every regulatory finding
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#3D3630]">
                <CheckCircle size={16} className="text-[#10B981]" /> AI-powered Q&A on your specific analysis
              </div>
            </div>

            <Button 
              onClick={() => setIsSignUpOpen(true)}
              className="mt-6 bg-[#A65E46] text-white hover:bg-[#8B4F3B] px-8 py-6 text-[16px] rounded-lg w-full max-w-[320px]"
            >
              Sign Up Free to Unlock &rarr;
            </Button>
            
            <button 
              onClick={() => setIsSignUpOpen(true)}
              className="mt-3 text-[14px] text-[#07203F] font-medium hover:underline"
            >
              Already have an account? Log in
            </button>
          </div>
        </div>

      </div>

      <Dialog open={isSignUpOpen} onOpenChange={(open) => {
        // block dismissal
      }}>
        <DialogContent className="max-w-[440px] p-8 gap-5 outline-none [&>button]:hidden pointer-events-auto" onPointerDownOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()}>
          <DialogHeader className="flex flex-col items-center pb-2">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={24} className="text-[#A65E46]" />
              <span className="text-[#07203F] font-bold text-[18px]">ASAPIntel</span>
            </div>
            <DialogTitle className="text-[24px] font-semibold text-[#02000D] mt-2">Create your account</DialogTitle>
            <p className="text-[14px] text-[#7A6E66] text-center mt-1">Your analysis is ready. Sign-up takes under 30 seconds.</p>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Input placeholder="Your full name" defaultValue="Prashant Sharma" className="h-11" />
            </div>
            <div>
              <Input type="email" placeholder="work@company.com" defaultValue="prashant@example.com" className="h-11" />
            </div>
            <div>
              <Input type="password" placeholder="Create a password (min 8 characters)" defaultValue="password123" className="h-11" />
            </div>

            <Button 
              onClick={handleSignUp}
              className="w-full bg-[#A65E46] text-white hover:bg-[#8B4F3B] h-11"
            >
              Create Account & Unlock Analysis &rarr;
            </Button>

            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-[#E8E0D8]"></div>
              <span className="flex-shrink-0 mx-4 text-[#7A6E66] text-[13px]">or</span>
              <div className="flex-grow border-t border-[#E8E0D8]"></div>
            </div>

            <Button 
              variant="outline"
              onClick={handleSignUp}
              className="w-full bg-white border-[#E8E0D8] text-[#3D3630] hover:bg-gray-50 h-11 flex items-center justify-center gap-2"
            >
              <SiGoogle className="text-[16px]" /> Continue with Google
            </Button>

            <p className="text-center text-[12px] text-[#7A6E66] mt-4">
              By creating an account you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
