import { AlertCircle, Info, Download, Share2, Printer, CheckCircle, Scale, FileText, BarChart2, Calendar, BookOpen, MessageSquare, ArrowRight } from "lucide-react";
import { Redirect, useLocation } from "wouter";
import { useAppContext } from "@/context/AppContext";
import { buildDealSummary, getTodayFormatted } from "@/lib/dealSummary";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function FullReportPage() {
  const { auth, wizardData } = useAppContext();
  const dealSummary = buildDealSummary(wizardData);
  const todayStr = getTodayFormatted();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'user', text: "What happens if we miss the 30-day FC-GPR deadline?" },
    { role: 'ai', text: "If FC-GPR is not filed within 30 days of share allotment, it becomes a FEMA contravention. You will need to apply for compounding under Section 15 of FEMA 1999. For procedural delays on amounts under ₹10 Cr, RBI typically imposes compounding fees between ₹25,000 to ₹2 lakh. The theoretical maximum is 3x the investment amount. We recommend proactive compounding rather than waiting for RBI to initiate proceedings. (Source: RBI Foreign Exchange (Compounding Proceedings) Rules, 2024)" }
  ]);

  if (!auth.isLoggedIn) {
    return <Redirect to="/report-preview" />;
  }

  const handleChipClick = (question: string) => {
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    
    // Simulate AI response
    setTimeout(() => {
      let reply = "Based on FEMA regulations, you must comply with the conditions stated in Section 3 of this report.";
      if (question.includes("increase ownership")) {
        reply = "Under the Automatic Route for IT/Fintech, you can increase ownership up to 100% without government approval, provided the target company does not engage in regulated payment aggregation activities.";
      } else if (question.includes("CCPS pricing")) {
        reply = "FEMA requires that non-residents acquire shares at a price not less than the Fair Market Value (FMV) determined by an internationally accepted pricing methodology, certified by a SEBI registered Merchant Banker or Chartered Accountant.";
      }
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    }, 1000);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: "I can help clarify specific conditions in the report. Please note I cannot provide legal advice, only regulatory intelligence based on the documents cited." }]);
    }, 1000);
  };

  const handleShareSubmit = () => {
    setIsShareModalOpen(false);
    toast({
      title: "Report shared",
      description: "Mehta Chambers will contact you within 2 hours.",
      duration: 5000,
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F0EC] flex flex-col">
      {/* Disclaimer Banner */}
      <div className="sticky top-0 z-40 bg-[#FEF9F0] border-b border-[#D9AA90] py-2.5 px-6 flex justify-between items-center w-full shadow-sm">
        <div className="flex items-center gap-2">
          <AlertCircle size={14} className="text-[#A65E46]" />
          <span className="text-[12px] text-[#5C4A3A]">Preliminary information only. Not legal advice in any form.</span>
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className="text-[#5C4A3A] hover:text-[#A65E46]"><Info size={14} /></button>
          </TooltipTrigger>
          <TooltipContent className="max-w-[300px] text-xs">
            This website has been designed only for the purposes of dissemination of information. No material on this website should be construed as legal advice.
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="flex flex-1 overflow-hidden h-[calc(100vh-41px)]">
        {/* Left Sidebar */}
        <div className="w-[220px] bg-white border-r border-[#E8E0D8] p-5 shrink-0 overflow-y-auto">
          <div className="text-[10px] uppercase text-[#7A6E66] font-semibold tracking-wider mb-4">REPORT SECTIONS</div>
          
          <nav className="space-y-1">
            <NavItem dotColor="#10B981" text="Route Determination" onClick={() => scrollToSection("sec-1")} />
            <NavItem dotColor="#F59E0B" text="Sectoral Cap Analysis" onClick={() => scrollToSection("sec-2")} />
            <NavItem dotColor="#EF4444" text="FEMA Conditions (RBI)" onClick={() => scrollToSection("sec-3")} />
            <NavItem dotColor="#F59E0B" text="CCI Assessment" onClick={() => scrollToSection("sec-4")} />
            <NavItem dotColor="#F59E0B" text="Filing Obligations" onClick={() => scrollToSection("sec-5")} />
            <NavItem dotColor="#3B82F6" text="Source Citations" onClick={() => scrollToSection("sec-6")} />
          </nav>

          <div className="mt-8 border-t border-[#E8E0D8] pt-4">
            <button className="flex items-center gap-2 text-[13px] text-[#3D3630] font-medium hover:text-[#A65E46] px-3 py-2 w-full transition-colors">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>

        {/* Center Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 relative">
          <div className="max-w-[800px] mx-auto space-y-6 pb-20">
            
            {/* Header Card */}
            <div className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-[#02000D] text-[24px] font-semibold">FDI Assessment Report</h2>
                  <p className="text-[#7A6E66] text-[13px] mt-1">ASAP-2026-0847 &middot; {todayStr}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 border border-[#E8E0D8] rounded-md text-[#7A6E66] hover:bg-gray-50"><Download size={16} /></button>
                  <button className="p-2 border border-[#E8E0D8] rounded-md text-[#7A6E66] hover:bg-gray-50"><Share2 size={16} /></button>
                  <button className="p-2 border border-[#E8E0D8] rounded-md text-[#7A6E66] hover:bg-gray-50"><Printer size={16} /></button>
                </div>
              </div>
              
              <div className="mt-5 bg-[#F8F6F4] rounded-lg p-3 text-[13px] text-[#3D3630] font-medium border border-[#E8E0D8]/60 inline-block">
                {dealSummary} &middot; {wizardData.route || 'Direct Route'} &middot; India Entity: {wizardData.hasIndiaEntity === 'No — This is a new investment' ? 'None' : wizardData.hasIndiaEntity}
              </div>
            </div>

            {/* Overall Risk */}
            <div className="bg-[#FFFBEB] border border-[#FCD34D] border-l-4 border-l-[#F59E0B] rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1">
                <div className="text-[11px] uppercase tracking-wider text-[#7A6E66] font-medium">OVERALL RISK RATING</div>
                <div className="text-[30px] font-bold text-[#D97706] leading-none mt-1 mb-2">AMBER — CONDITIONAL</div>
                <p className="text-[13px] text-[#92400E] leading-relaxed">
                  Investment is permitted but specific FEMA conditions and sector-specific approvals apply. Review all conditions before proceeding.
                </p>
              </div>
              <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
                <span className="bg-[#D1FAE5] text-[#065F46] text-[12px] font-medium px-3 py-1.5 rounded-md border border-[#A7F3D0]">Route: Automatic</span>
                <span className="bg-[#FEF3C7] text-[#B45309] text-[12px] font-medium px-3 py-1.5 rounded-md border border-[#FDE68A]">3 Conditions</span>
                <span className="bg-[#DBEAFE] text-[#1D4ED8] text-[12px] font-medium px-3 py-1.5 rounded-md border border-[#BFDBFE]">4 Filings Required</span>
              </div>
            </div>

            {/* Sec 1 */}
            <div id="sec-1" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex justify-between items-center mb-6 border-b border-[#E8E0D8] pb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-[#10B981]" />
                  <h3 className="text-[18px] font-medium text-[#02000D]">Route Determination</h3>
                </div>
                <div className="bg-[#D1FAE5] text-[#065F46] rounded-full px-3 py-0.5 text-[12px] font-medium">AUTOMATIC ROUTE</div>
              </div>
              
              <div className="space-y-4">
                <p className="text-[14px] text-[#3D3630] leading-relaxed">
                  FDI in IT/Fintech sector permitted up to 100% via Automatic Route — no prior government approval required.
                </p>
                <div className="bg-[#FEF3C7] border border-[#FCD34D] rounded-lg p-3 text-[13px] text-[#92400E]">
                  <span className="font-semibold">NBFC/PA Flag</span> — Payment aggregator activity may require separate RBI Payment Aggregator licence under the 2020 PA-PG Guidelines.
                </div>
              </div>
              
              <div className="bg-[#F8F6F4] border-l-2 border-l-[#D9AA90] px-3.5 py-2.5 rounded-r-md mt-6 text-[12px] text-[#7A6E66]">
                DPIIT Consolidated FDI Policy 2020, Para 5.2.1 &middot; Press Note 3 (2020 Series) &middot; Press Note 2 (2026 Series)
              </div>
            </div>

            {/* Sec 2 */}
            <div id="sec-2" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex justify-between items-center mb-6 border-b border-[#E8E0D8] pb-4">
                <div className="flex items-center gap-2">
                  <Scale size={20} className="text-[#F59E0B]" />
                  <h3 className="text-[18px] font-medium text-[#02000D]">Sectoral Cap Analysis</h3>
                </div>
                <div className="bg-[#FEF3C7] text-[#B45309] rounded-full px-3 py-0.5 text-[12px] font-medium">REVIEW REQUIRED</div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#E8E0D8] text-[#7A6E66]">
                      <th className="pb-3 font-medium">Regulator</th>
                      <th className="pb-3 font-medium">Cap/Condition</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E0D8]">
                    <tr>
                      <td className="py-3 font-medium text-[#02000D]">DPIIT FDI Policy</td>
                      <td className="py-3 text-[#3D3630]">100%</td>
                      <td className="py-3 text-[#10B981]">✓ Within cap</td>
                      <td className="py-3 text-[#7A6E66]">IT / Software sector — full ownership permitted</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium text-[#02000D]">RBI (NBFC / PA)</td>
                      <td className="py-3 text-[#3D3630]">Licencing</td>
                      <td className="py-3 text-[#F59E0B]">⚠ Review</td>
                      <td className="py-3 text-[#7A6E66]">PA licence required for payment aggregation activity</td>
                    </tr>
                    <tr>
                      <td className="py-3 font-medium text-[#02000D]">SEBI</td>
                      <td className="py-3 text-[#3D3630]">N/A</td>
                      <td className="py-3 text-[#7A6E66]">✓ Not applicable</td>
                      <td className="py-3 text-[#7A6E66]">No listed securities or AIF involvement detected</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sec 3 */}
            <div id="sec-3" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex items-center gap-2 mb-6 border-b border-[#E8E0D8] pb-4">
                <FileText size={20} className="text-[#07203F]" />
                <h3 className="text-[18px] font-medium text-[#02000D]">FEMA Compliance Conditions (RBI)</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-[14px] font-medium text-[#02000D] hover:no-underline">
                    <span className="flex items-center gap-2"><span className="text-[#F59E0B]">⚠</span> FMV Pricing Requirement</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[13px] text-[#3D3630] leading-relaxed bg-[#F8F6F4] p-4 rounded-md">
                    Shares must be issued at or above Fair Market Value per an internationally accepted methodology, certified by a SEBI-registered merchant banker. Valuation certificate valid 90 days from date of issue.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-[14px] font-medium text-[#02000D] hover:no-underline">
                    <span className="flex items-center gap-2"><span className="text-[#F59E0B]">⚠</span> 60-Day Allotment Rule</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[13px] text-[#3D3630] leading-relaxed bg-[#F8F6F4] p-4 rounded-md">
                    Investment funds received from overseas must result in share allotment within 60 calendar days of receipt. Unallotted funds after 60 days must be returned.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-[14px] font-medium text-[#02000D] hover:no-underline">
                    <span className="flex items-center gap-2"><span className="text-[#F59E0B]">⚠</span> FC-GPR Filing</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[13px] text-[#3D3630] leading-relaxed bg-[#F8F6F4] p-4 rounded-md">
                    Form FC-GPR to be filed on RBI FIRMS portal within 30 days of share allotment. Late filing triggers Late Submission Fees under FEMA.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-[14px] font-medium text-[#02000D] hover:no-underline border-b-0">
                    <span className="flex items-center gap-2"><span className="text-[#10B981]">✓</span> Instrument Eligibility</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-[13px] text-[#3D3630] leading-relaxed bg-[#F8F6F4] p-4 rounded-md">
                    CCPS (Compulsorily Convertible Preference Shares) qualifies as FDI-eligible equity under FEMA NDI Rules 2019.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Sec 4 */}
            <div id="sec-4" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex justify-between items-center mb-6 border-b border-[#E8E0D8] pb-4">
                <div className="flex items-center gap-2">
                  <BarChart2 size={20} className="text-[#07203F]" />
                  <h3 className="text-[18px] font-medium text-[#02000D]">CCI Merger Control Assessment</h3>
                </div>
                <div className="bg-[#D1FAE5] text-[#065F46] rounded-full px-3 py-0.5 text-[12px] font-medium">BELOW THRESHOLD</div>
              </div>
              
              <p className="text-[14px] text-[#3D3630] leading-relaxed mb-4">
                Deal value (USD 6M / ~₹504 Cr) is below both the traditional asset/turnover thresholds and the Deal Value Threshold (₹2,000 Cr) introduced September 2024. No mandatory pre-merger notification to CCI is required.
              </p>
              <div className="text-[12px] text-[#7A6E66]">
                <span className="font-medium">Source:</span> CCI (Combinations) Regulations 2024 — Deal Value Threshold provisions
              </div>
            </div>

            {/* Sec 5 */}
            <div id="sec-5" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex items-center gap-2 mb-6 border-b border-[#E8E0D8] pb-4">
                <Calendar size={20} className="text-[#07203F]" />
                <h3 className="text-[18px] font-medium text-[#02000D]">Post-Investment Filing Obligations</h3>
              </div>
              
              <div className="relative pl-6 border-l-2 border-[#E8E0D8] space-y-8 py-2">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#3B82F6] ring-4 ring-white"></div>
                  <h4 className="text-[14px] font-semibold text-[#02000D] mb-1">Day 0: Investment Funds Received</h4>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#EF4444] ring-4 ring-white"></div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-[14px] font-semibold text-[#02000D]">Day +30: FC-GPR Filing Due</h4>
                    <span className="bg-[#FEE2E2] text-[#B91C1C] text-[10px] px-2 py-0.5 rounded font-bold">URGENT</span>
                  </div>
                  <p className="text-[13px] text-[#7A6E66]">File on RBI FIRMS portal. Required documents: FIRC, KYC, valuation certificate, CCPS subscription agreement.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#E8E0D8] ring-4 ring-white"></div>
                  <h4 className="text-[14px] font-semibold text-[#02000D] mb-1">Day +30: PAS-3 Filing Due</h4>
                  <p className="text-[13px] text-[#7A6E66]">Return of Allotment with Ministry of Corporate Affairs (MCA).</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#E8E0D8] ring-4 ring-white"></div>
                  <h4 className="text-[14px] font-semibold text-[#02000D] mb-1">Day +60: Share Certificate Issuance</h4>
                  <p className="text-[13px] text-[#7A6E66]">Issue physical/demat CCPS certificate to investor.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#E8E0D8] ring-4 ring-white"></div>
                  <h4 className="text-[14px] font-semibold text-[#02000D] mb-1">Annual Jul 15: FLA Annual Return</h4>
                  <p className="text-[13px] text-[#7A6E66]">Foreign Liabilities & Assets return on RBI FIRMS. Required every year while investment is outstanding.</p>
                </div>
              </div>
            </div>

            {/* Sec 6 */}
            <div id="sec-6" className="bg-white border border-[#E8E0D8] rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={20} className="text-[#07203F]" />
                <h3 className="text-[18px] font-medium text-[#02000D]">Regulatory Sources Consulted</h3>
              </div>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="1"><AccordionTrigger className="text-[13px]">DPIIT Consolidated FDI Policy 2020</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">DPIIT, Ministry of Commerce — Oct 2020</AccordionContent></AccordionItem>
                <AccordionItem value="2"><AccordionTrigger className="text-[13px]">RBI Master Direction on Foreign Investment</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">RBI — Updated 2024</AccordionContent></AccordionItem>
                <AccordionItem value="3"><AccordionTrigger className="text-[13px]">Press Note 3 (2020 Series)</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">DPIIT — Apr 2020</AccordionContent></AccordionItem>
                <AccordionItem value="4"><AccordionTrigger className="text-[13px]">Press Note 2 (2026 Series)</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">DPIIT — 2026</AccordionContent></AccordionItem>
                <AccordionItem value="5"><AccordionTrigger className="text-[13px]">FEMA NDI Rules 2019</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">Ministry of Finance — Oct 2019</AccordionContent></AccordionItem>
                <AccordionItem value="6"><AccordionTrigger className="text-[13px]">CCI (Combinations) Regulations 2024</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">Competition Commission of India — Sep 2024</AccordionContent></AccordionItem>
                <AccordionItem value="7"><AccordionTrigger className="text-[13px] border-b-0">RBI Payment Aggregator Guidelines 2020</AccordionTrigger><AccordionContent className="text-[12px] text-[#7A6E66]">RBI — Mar 2020</AccordionContent></AccordionItem>
              </Accordion>
            </div>

            {/* Sec 7 Verified Partners */}
            <div className="bg-[#07203F] rounded-xl p-8 mt-10 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Scale size={24} className="text-white" />
                <h3 className="text-[20px] font-semibold text-white">Verified Law Partners</h3>
              </div>
              <p className="text-[14px] text-white/72 mb-8">
                Need professional support to execute this transaction? Connect with our curated panel of FDI specialists who have reviewed your report.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <PartnerCard 
                  name="Krishnamurthy & Associates" 
                  city="Mumbai" 
                  tags="FEMA, Fintech FDI" 
                  response="Responds in 4 hours" 
                />
                <PartnerCard 
                  name="Mehta Chambers" 
                  city="Bangalore" 
                  tags="Startup FDI, RBI Compounding" 
                  response="Responds in 2 hours" 
                  verified 
                />
                <PartnerCard 
                  name="Varma & Co. Regulatory Counsel" 
                  city="New Delhi" 
                  tags="DPIIT Approvals, PN3 Clearances" 
                  response="Responds in 6 hours" 
                />
              </div>

              <div className="mt-8 flex flex-col items-center">
                <button 
                  onClick={() => setIsShareModalOpen(true)}
                  className="bg-white text-[#07203F] hover:bg-gray-100 px-6 py-3 rounded-lg text-[14px] font-medium transition-colors inline-flex items-center gap-2"
                >
                  Share this report with a selected partner &rarr;
                </button>
                <p className="text-white/40 text-[12px] text-center mt-4">
                  Our referral fee is charged to the law partner, not to you. ASAP Intel does not provide legal advice.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Panel AI */}
        <div className="w-[320px] bg-white border-l border-[#E8E0D8] flex flex-col shrink-0">
          <div className="p-5 border-b border-[#E8E0D8]">
            <div className="flex items-center gap-2">
              <MessageSquare size={18} className="text-[#A65E46]" />
              <h3 className="text-[16px] font-medium text-[#02000D]">Ask about this report</h3>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            <div className="flex flex-wrap gap-2 mb-2">
              {["What is the FC-GPR deadline?", "Can I increase ownership to 51%?", "What does the CCPS pricing rule mean?", "What if I miss the filing date?"].map(q => (
                <button 
                  key={q}
                  onClick={() => handleChipClick(q)}
                  className="bg-[#EBDED4] hover:bg-[#D9AA90] text-[#3D3630] text-[12px] px-3.5 py-1.5 rounded-full text-left leading-tight transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="space-y-4 flex-1">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`text-[13px] p-3 max-w-[85%] leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#07203F] text-white rounded-t-xl rounded-bl-xl rounded-br-sm' 
                      : 'bg-[#F8F6F4] text-[#3D3630] border border-[#E8E0D8] rounded-t-xl rounded-br-xl rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-[#E8E0D8] bg-white">
            <div className="relative">
              <Input 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendChat()}
                placeholder="Ask a question about this report..." 
                className="pr-10 text-[13px]"
              />
              <button 
                onClick={handleSendChat}
                className="absolute right-1 top-1 w-7 h-7 bg-[#A65E46] rounded flex items-center justify-center text-white hover:bg-[#8B4F3B]"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
        <DialogContent className="max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Share Report with Partner</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Select defaultValue="mehta">
                <SelectTrigger>
                  <SelectValue placeholder="Select firm" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="krishna">Krishnamurthy & Associates</SelectItem>
                  <SelectItem value="mehta">Mehta Chambers</SelectItem>
                  <SelectItem value="varma">Varma & Co. Regulatory Counsel</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Textarea placeholder="Add a note (optional)" className="h-24 resize-none" />
            </div>
            <Button onClick={handleShareSubmit} className="w-full bg-[#A65E46] hover:bg-[#8B4F3B]">
              Send Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function NavItem({ dotColor, text, onClick }: { dotColor: string, text: string, onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg hover:bg-[#EBDED4] transition-colors text-left group">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }}></div>
      <span className="text-[14px] text-[#3D3630] font-medium group-hover:text-[#02000D]">{text}</span>
    </button>
  );
}

function PartnerCard({ name, city, tags, response, verified }: { name: string, city: string, tags: string, response: string, verified?: boolean }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-[10px] p-5 flex flex-col h-full relative">
      {verified && (
        <div className="absolute top-4 right-4 bg-[#A65E46] w-2 h-2 rounded-full shadow-[0_0_0_2px_rgba(166,94,70,0.3)]"></div>
      )}
      <div className="mb-3">
        <span className="bg-[#D9AA90] text-[#02000D] text-[11px] font-semibold px-2 py-0.5 rounded">{city}</span>
      </div>
      <h4 className="text-white font-medium text-[15px] mb-1">{name}</h4>
      <p className="text-white/70 text-[12px] mb-4">{tags}</p>
      
      <div className="mt-auto">
        <div className="text-white/55 text-[12px] mb-3">{response}</div>
        <button className="w-full bg-[#A65E46] hover:bg-[#8B4F3B] text-white py-2 rounded-md text-[13px] font-medium transition-colors">
          Request Introduction
        </button>
      </div>
    </div>
  );
}
