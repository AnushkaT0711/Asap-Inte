import { Link, useLocation } from "wouter";
import { Shield } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { DisclaimerModal } from "./DisclaimerModal";
import { useAppContext } from "@/context/AppContext";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const { auth } = useAppContext();

  const handleStartAssessment = () => {
    const accepted = localStorage.getItem("disclaimerAccepted");
    if (accepted === "true") {
      setLocation("/assess");
    } else {
      setIsDisclaimerOpen(true);
    }
  };

  return (
    <>
      <nav className="h-[64px] bg-[#07203F] sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 w-full border-b border-[#D9AA90]/20">
        <Link href="/" className="flex items-center gap-2" data-testid="nav-logo">
          <Shield size={22} className="text-[#A65E46]" />
          <span className="text-white font-semibold text-[18px]">ASAPIntel</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#how-it-works" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-how-it-works">How It Works</a>
          <a href="#" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-for-law-firms">For Law Firms</a>
          <Link href="/pricing" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-pricing">Pricing</Link>
          <Link href="/developers" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-api">API</Link>
        </div>

        <div className="flex items-center gap-3">
          {auth.isLoggedIn ? (
            <Button variant="ghost" className="text-white border border-white hover:bg-white/10" onClick={() => setLocation("/dashboard")} data-testid="nav-dashboard">
              Dashboard
            </Button>
          ) : (
            <Button variant="ghost" className="text-white border border-white hover:bg-white/10" data-testid="nav-signin">
              Sign In
            </Button>
          )}
          <Button onClick={handleStartAssessment} className="bg-[#A65E46] text-white hover:bg-[#8B4F3B]" data-testid="nav-start-assessment">
            Start Assessment &rarr;
          </Button>
        </div>
      </nav>

      <DisclaimerModal open={isDisclaimerOpen} onOpenChange={setIsDisclaimerOpen} />
    </>
  );
}
