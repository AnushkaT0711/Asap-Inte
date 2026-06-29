import { Lock, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppContext } from "@/context/AppContext";
import { useLocation, Redirect } from "wouter";
import { useState } from "react";
import { buildDealSummary } from "@/lib/dealSummary";

export default function PaymentPage() {
  const { selectedPlan, auth, wizardData } = useAppContext();
  const dealSummary = buildDealSummary(wizardData);
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!selectedPlan) {
    return <Redirect to="/pricing" />;
  }

  const tax = selectedPlan.price * 0.18;
  const total = selectedPlan.price + tax;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setLocation("/journey");
      }, 1000);
    }, 2000);
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F0EC] py-12 px-6">
      <div className="max-w-[900px] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* LEFT: Payment Form */}
        <div className="lg:col-span-3 bg-white border border-[#E8E0D8] rounded-2xl p-8">
          <h2 className="text-[#02000D] text-[24px] font-semibold mb-2">Complete your purchase</h2>
          <p className="text-[#7A6E66] text-[15px] mb-8">Secure payment. Analysis delivered instantly after payment.</p>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label className="text-[13px] text-[#7A6E66]">Cardholder Name</Label>
              <Input defaultValue={auth.userName || ""} placeholder="As on card" className="h-11" />
            </div>

            <div className="space-y-2">
              <Label className="text-[13px] text-[#7A6E66]">Card Number</Label>
              <Input placeholder="1234 5678 9012 3456" className="h-11 font-mono tracking-widest" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[13px] text-[#7A6E66]">Expiry</Label>
                <Input placeholder="MM / YY" className="h-11" />
              </div>
              <div className="space-y-2">
                <Label className="text-[13px] text-[#7A6E66]">CVV</Label>
                <Input type="password" placeholder="•••" maxLength={3} className="h-11 font-mono" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[13px] text-[#7A6E66]">Billing Email</Label>
              <Input defaultValue={auth.userEmail || "prashant@example.com"} className="h-11" />
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox id="save-card" className="data-[state=checked]:bg-[#07203F] data-[state=checked]:border-[#07203F]" />
              <label htmlFor="save-card" className="text-sm text-[#3D3630] cursor-pointer">
                Save payment details for future analyses
              </label>
            </div>

            <Button 
              onClick={handlePay}
              disabled={isProcessing || isSuccess}
              className={`w-full py-6 text-[16px] rounded-lg mt-4 transition-colors ${
                isSuccess ? 'bg-[#10B981] text-white hover:bg-[#10B981]' : 
                'bg-[#A65E46] text-white hover:bg-[#8B4F3B]'
              }`}
            >
              {isSuccess ? (
                <span className="flex items-center gap-2"><CheckCircle size={20} /> Payment Successful!</span>
              ) : isProcessing ? (
                <span className="flex items-center gap-2"><Loader2 size={20} className="animate-spin" /> Processing...</span>
              ) : (
                `Pay ₹${total.toLocaleString('en-IN')} \u2192`
              )}
            </Button>

            <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#7A6E66] mt-4">
              <Lock size={12} />
              <span>Secured by Razorpay &middot; PCI DSS Compliant &middot; 256-bit SSL</span>
            </div>
            <p className="text-center text-[11px] text-[#7A6E66] mt-3 italic">
              Demo Mode — no real payment is processed in this prototype.
            </p>
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-[#E8E0D8] rounded-2xl p-7 sticky top-8">
            <h3 className="text-[18px] font-semibold text-[#02000D] mb-5">Order Summary</h3>
            
            <div className="mb-6">
              <div className="text-[15px] font-medium text-[#3D3630] mb-2">
                {selectedPlan.plan === 'standard' ? 'Standard Assessment' : 'Comprehensive Assessment'}
              </div>
              <div className="bg-[#EBDED4] rounded px-2.5 py-1 text-[11px] text-[#3D3630] font-medium inline-block">
                {dealSummary}
              </div>
            </div>

            <div className="h-px bg-[#E8E0D8] w-full mb-4"></div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-[14px]">
                <span className="text-[#7A6E66]">Subtotal</span>
                <span className="text-[#02000D]">₹{selectedPlan.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[14px]">
                <span className="text-[#7A6E66]">GST (18%)</span>
                <span className="text-[#02000D]">₹{tax.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="h-px bg-[#E8E0D8] w-full mb-4"></div>

            <div className="flex justify-between items-end mb-1">
              <span className="text-[16px] font-medium text-[#02000D]">Total</span>
              <span className="text-[28px] font-bold text-[#02000D] leading-none">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="text-right text-[12px] text-[#7A6E66] mb-6">Inclusive of all taxes</div>

            <div className="bg-[#F8F6F4] rounded-lg p-3 text-[13px] text-[#7A6E66] text-center border border-[#E8E0D8]">
              Billed once. Analysis valid 90 days.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
