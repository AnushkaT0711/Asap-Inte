import { useState } from "react";
import { Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import type { SubscriptionTier } from "@/context/AppContext";

// ─── feature list helper ─────────────────────────────────────────────────────

function FeatureItem({ text, muted }: { text: string; muted?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check size={15} className={`mt-0.5 shrink-0 ${muted ? "text-[#C8BFBA]" : "text-[#10B981]"}`} />
      <span className={`text-[14px] leading-snug ${muted ? "text-[#B0A89E]" : "text-[#4A4540]"}`}>{text}</span>
    </li>
  );
}

// ─── single plan card ─────────────────────────────────────────────────────────

interface PlanCardProps {
  tier: SubscriptionTier;
  name: string;
  badge?: string;
  priceMonthly: string;
  priceAnnual: string;
  priceAnnualStrike?: string;
  priceAnnualSaving?: string;
  subtitle?: string;
  features: Array<{ text: string; muted?: boolean }>;
  buttonLabel: string;
  buttonStyle: "current" | "navy" | "terracotta";
  prominent?: boolean;
  annual: boolean;
  currentTier: SubscriptionTier;
  onSubscribe: (tier: SubscriptionTier) => void;
}

function PlanCard({
  tier, name, badge, priceMonthly, priceAnnual, priceAnnualStrike, priceAnnualSaving,
  subtitle, features, buttonLabel, buttonStyle, prominent, annual, currentTier, onSubscribe,
}: PlanCardProps) {
  const isCurrent = currentTier === tier;

  return (
    <div className={`relative flex flex-col rounded-[16px] bg-white p-8 ${
      prominent
        ? "border-2 border-[#A65E46] shadow-lg shadow-[#A65E46]/10"
        : "border border-[#E8E0D8]"
    }`}>
      {badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="bg-[#A65E46] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">
            {badge}
          </span>
        </div>
      )}

      {/* Plan name */}
      <p className="text-[11px] font-bold text-[#7A6E66] uppercase tracking-widest mb-3">{name}</p>

      {/* Price */}
      <div className="mb-1">
        {annual && priceAnnualStrike ? (
          <>
            <div className="flex items-baseline gap-2">
              <span className="text-[38px] font-bold text-[#02000D] leading-none">{priceAnnual.split("/")[0]}</span>
              <span className="text-[15px] text-[#7A6E66]">/{priceAnnual.split("/")[1]}</span>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[13px] text-[#B0A89E] line-through">{priceAnnualStrike}</span>
              <span className="text-[12px] text-[#10B981] font-semibold">{priceAnnualSaving}</span>
            </div>
          </>
        ) : (
          <div className="flex items-baseline gap-2">
            <span className="text-[38px] font-bold text-[#02000D] leading-none">
              {(annual ? priceAnnual : priceMonthly).split("/")[0]}
            </span>
            {(annual ? priceAnnual : priceMonthly).split("/")[1] && (
              <span className="text-[15px] text-[#7A6E66]">
                /{(annual ? priceAnnual : priceMonthly).split("/")[1]}
              </span>
            )}
          </div>
        )}
      </div>

      {subtitle && (
        <p className="text-[13px] text-[#7A6E66] leading-snug mt-2 mb-5 min-h-[36px]">{subtitle}</p>
      )}
      {!subtitle && <div className="mb-5" />}

      {/* Divider */}
      <div className="border-t border-[#F0ECE8] mb-5" />

      {/* Features */}
      <ul className="space-y-3 flex-1">
        {features.map((f, i) => (
          <FeatureItem key={i} text={f.text} muted={f.muted} />
        ))}
      </ul>

      {/* Button */}
      <div className="mt-7">
        {isCurrent ? (
          <button
            disabled
            className="w-full py-3 rounded-[10px] text-[14px] font-medium bg-[#F4F0EC] text-[#B0A89E] cursor-not-allowed border border-[#E8E0D8]"
          >
            Current Plan
          </button>
        ) : buttonStyle === "current" ? (
          <button
            disabled
            className="w-full py-3 rounded-[10px] text-[14px] font-medium bg-[#F4F0EC] text-[#B0A89E] cursor-not-allowed border border-[#E8E0D8]"
          >
            {buttonLabel}
          </button>
        ) : (
          <button
            onClick={() => onSubscribe(tier)}
            className={`w-full py-3 rounded-[10px] text-[14px] font-medium text-white transition-colors ${
              buttonStyle === "navy"
                ? "bg-[#07203F] hover:bg-[#0A2F5A]"
                : "bg-[#A65E46] hover:bg-[#8B4F3B]"
            }`}
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const { subscription, setSubscription } = useAppContext();
  const { toast } = useToast();

  const handleSubscribe = (tier: SubscriptionTier) => {
    setSubscription(tier);
    toast({
      title: "Demo Mode",
      description: "Subscription activated — no payment was processed.",
      duration: 4000,
    });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F4F0EC]">
      <Navbar />

      <main className="flex-1 py-[72px] px-6">
        <div className="max-w-[1080px] mx-auto">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-[#02000D] mb-4">Choose your plan</h1>
            <p className="text-[16px] text-[#7A6E66]">Preliminary FDI intelligence before you engage counsel.</p>

            {/* Monthly / Annual toggle */}
            <div className="inline-flex items-center gap-1 bg-white border border-[#E8E0D8] rounded-[10px] p-1 mt-8">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-[8px] text-[14px] font-medium transition-colors ${
                  !annual ? "bg-[#07203F] text-white" : "text-[#7A6E66] hover:text-[#02000D]"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-[8px] text-[14px] font-medium transition-colors flex items-center gap-2 ${
                  annual ? "bg-[#07203F] text-white" : "text-[#7A6E66] hover:text-[#02000D]"
                }`}
              >
                Annual
                <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                  annual ? "bg-white/20 text-white" : "bg-[#D1FAE5] text-[#065F46]"
                }`}>
                  Save 17%
                </span>
              </button>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

            {/* FREE */}
            <PlanCard
              tier="free"
              name="Free"
              priceMonthly="$0"
              priceAnnual="$0"
              features={[
                { text: "2 FDI intelligence journeys" },
                { text: "Full dashboard access" },
                { text: "AI Q&A on your journeys" },
                { text: "No API access", muted: true },
              ]}
              buttonLabel="Current Plan"
              buttonStyle="current"
              annual={annual}
              currentTier={subscription}
              onSubscribe={handleSubscribe}
            />

            {/* DASHBOARD */}
            <PlanCard
              tier="dashboard"
              name="Dashboard"
              badge="Most Popular"
              priceMonthly="$199/mo"
              priceAnnual="$1,990/yr"
              priceAnnualStrike="$2,388"
              priceAnnualSaving="save $398/yr"
              subtitle="For funds and corporates running regular India entry analysis."
              features={[
                { text: "Unlimited journeys" },
                { text: "Full dashboard + compliance calendar" },
                { text: "AI Q&A on every journey" },
                { text: "Verified Law Partner routing" },
                { text: "No API access", muted: true },
              ]}
              buttonLabel="Subscribe"
              buttonStyle="navy"
              prominent
              annual={annual}
              currentTier={subscription}
              onSubscribe={handleSubscribe}
            />

            {/* ALL ACCESS */}
            <PlanCard
              tier="all_access"
              name="All Access"
              priceMonthly="$449/mo"
              priceAnnual="$4,490/yr"
              priceAnnualStrike="$5,388"
              priceAnnualSaving="save $898/yr"
              subtitle="For teams embedding ASAPIntel into their own workflow tools."
              features={[
                { text: "Everything in Dashboard" },
                { text: "API key generation" },
                { text: "API reference documentation" },
                { text: "Priority Verified Law Partner routing" },
              ]}
              buttonLabel="Subscribe"
              buttonStyle="terracotta"
              annual={annual}
              currentTier={subscription}
              onSubscribe={handleSubscribe}
            />

          </div>

          {/* Demo notice */}
          <p className="text-center text-[12px] text-[#7A6E66] mt-10">
            Demo Mode — no real payment is processed in this prototype. Pricing shown is illustrative.
          </p>

        </div>
      </main>
    </div>
  );
}
