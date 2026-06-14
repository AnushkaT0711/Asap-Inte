import { FileText, Shield, Check, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useAppContext } from "@/context/AppContext";

export default function PricingPage() {
  const [, setLocation] = useLocation();
  const { setSelectedPlan } = useAppContext();

  const handleSelectPlan = (plan: 'standard' | 'comprehensive', price: number) => {
    setSelectedPlan({ plan, price });
    setLocation("/payment");
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F0EC] py-16 px-6">
      
      <div className="text-center max-w-[600px] mx-auto mb-12">
        <h4 className="text-[11px] uppercase tracking-[0.1em] text-[#7A6E66] font-semibold mb-3">CHOOSE YOUR REPORT TYPE</h4>
        <h2 className="text-[#02000D] mb-3 text-[32px]">Pay only for what you need.</h2>
        <p className="text-[16px] text-[#7A6E66]">One-time purchase per report. No monthly fees. No subscriptions.</p>
      </div>

      <div className="max-w-[800px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        
        {/* Standard Plan */}
        <div className="bg-white border border-[#E8E0D8] rounded-2xl p-8 flex flex-col relative h-full">
          <div className="w-16 h-16 rounded-full bg-[#EBDED4] flex items-center justify-center mb-6">
            <FileText size={32} className="text-[#07203F]" />
          </div>
          
          <h3 className="text-[20px] font-semibold text-[#02000D] mb-2">Standard Assessment</h3>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-[44px] font-bold text-[#02000D]">₹18,000</span>
            <span className="text-[#7A6E66]">/report</span>
          </div>
          <p className="text-[14px] text-[#7A6E66] mb-8 pb-6 border-b border-[#E8E0D8]">
            Best for single-sector, straightforward investments
          </p>

          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-start gap-2 bg-[#FDF8F5] rounded-md px-2.5 py-1.5 border-l-[3px] border-l-[#A65E46] text-[#A65E46] font-medium text-[14px] -ml-2.5 mb-4">
              <span className="mt-0.5">★</span> AI-Powered Q&A (30 days)
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Route determination (Automatic / Government)
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Sectoral cap analysis
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> FEMA conditions checklist (RBI)
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> 3 regulatory bodies checked
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Filing obligation calendar with deadlines
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> PDF download
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Source citations
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Valid for 90 days
            </li>
          </ul>

          <Button 
            variant="outline"
            className="w-full border-[#A65E46] text-[#A65E46] hover:bg-[#FDF8F5] py-6 text-[16px] rounded-lg mt-auto"
            onClick={() => handleSelectPlan('standard', 18000)}
          >
            Buy Standard Report
          </Button>
        </div>

        {/* Comprehensive Plan */}
        <div className="bg-white border-2 border-[#A65E46] rounded-2xl p-8 flex flex-col relative h-full shadow-lg">
          <div className="w-16 h-16 rounded-full bg-[#A65E46] flex items-center justify-center mb-6">
            <Shield size={32} className="text-white" />
          </div>
          
          <h3 className="text-[20px] font-semibold text-[#02000D] mb-2">Comprehensive Assessment</h3>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-[44px] font-bold text-[#02000D]">₹25,000</span>
            <span className="text-[#7A6E66]">/report</span>
          </div>
          <p className="text-[14px] text-[#7A6E66] mb-8 pb-6 border-b border-[#E8E0D8]">
            Multi-sector, complex structures, complete analysis
          </p>

          <ul className="space-y-3 mb-8 flex-1">
            <li className="flex items-start gap-2 bg-[#FDF8F5] rounded-md px-2.5 py-1.5 border-l-[3px] border-l-[#07203F] text-[#A65E46] font-medium text-[14px] -ml-2.5 mb-4">
              <span className="mt-0.5">★</span> AI-Powered Q&A (90 days)
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630] font-medium">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Everything in Standard
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> All 6 regulatory bodies checked simultaneously
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> CCI merger control threshold calculation
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Press Note 3 / PN2 (2026) beneficial ownership screening
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> SEBI / NBFC dual-regulator analysis
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Fintech and regulated-sector deep analysis
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Access to Verified Law Partners
            </li>
            <li className="flex items-start gap-2 text-[14px] text-[#3D3630]">
              <Check size={16} className="text-[#10B981] shrink-0 mt-0.5" /> Secure report sharing with legal professionals
            </li>
          </ul>

          <Button 
            className="w-full bg-[#A65E46] text-white hover:bg-[#8B4F3B] py-6 text-[16px] rounded-lg mt-auto"
            onClick={() => handleSelectPlan('comprehensive', 25000)}
          >
            Buy Comprehensive Report
          </Button>
        </div>

      </div>

      {/* Frequent Users Section */}
      <div className="max-w-[800px] mx-auto mt-6 bg-white border border-[#E8E0D8] rounded-2xl p-7 md:px-8">
        <div className="flex items-center gap-2 mb-2">
          <Users size={20} className="text-[#07203F]" />
          <h3 className="text-[17px] font-medium text-[#02000D]">Frequent Users</h3>
        </div>
        <p className="text-[14px] text-[#7A6E66] mb-5">
          Save up to 30% when you buy in bundles. Ideal for law firms, PE funds, and deal teams.
        </p>
        
        <div className="flex flex-wrap gap-3 mb-5">
          <div className="bg-[#EBDED4] rounded-lg px-5 py-3">
            <div className="font-semibold text-[#02000D] text-[15px]">5 Reports — ₹89,000</div>
            <div className="text-[12px] text-[#7A6E66] mt-0.5">₹17,800 / report</div>
          </div>
          <div className="bg-[#EBDED4] rounded-lg px-5 py-3">
            <div className="font-semibold text-[#02000D] text-[15px]">10 Reports — ₹1,70,000</div>
            <div className="text-[12px] text-[#7A6E66] mt-0.5">₹17,000 / report &middot; Save 6%</div>
          </div>
          <div className="bg-[#07203F] rounded-lg px-5 py-3 border border-[#07203F]">
            <div className="font-semibold text-white text-[15px]">25 Reports — ₹3,75,000</div>
            <div className="text-[12px] text-white/70 mt-0.5">₹15,000 / report &middot; Save 17%</div>
          </div>
        </div>

        <a href="#" className="text-[13px] text-[#A65E46] font-medium hover:underline">
          Need more than 25? Contact us for enterprise pricing &rarr;
        </a>
      </div>

    </div>
  );
}
