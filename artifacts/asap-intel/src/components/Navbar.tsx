import { Link, useLocation } from "wouter";
import { Shield, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { DisclaimerModal } from "./DisclaimerModal";
import { useAppContext } from "@/context/AppContext";

function SignInModal({ onClose }: { onClose: () => void }) {
  const { setAuth } = useAppContext();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuth({ isLoggedIn: true, userName: email, userEmail: email });
    onClose();
    setLocation("/dashboard");
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-[420px] shadow-xl">
        <div className="flex items-start justify-between mb-6">
          <h2 className="text-[22px] font-semibold text-[#02000D]">Sign In</h2>
          <button onClick={onClose} className="text-[#7A6E66] hover:text-[#02000D] transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium text-[#7A6E66] mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-10 px-3 border border-[#E8E0D8] rounded-[8px] text-[14px] text-[#02000D] outline-none focus:border-[#A65E46] transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-[10px] bg-[#A65E46] text-white text-[14px] font-medium hover:bg-[#8B4F3B] transition-colors mt-2"
          >
            Sign In
          </button>
        </form>

        <p className="text-[13px] text-[#7A6E66] text-center mt-5">
          Don&apos;t have an account?{" "}
          <button
            onClick={() => { onClose(); setLocation("/signup"); }}
            className="text-[#A65E46] font-medium hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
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
          <a href="#" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-for-advisory-firms">For Advisory Firms</a>
          <Link href="/pricing" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-pricing">Pricing</Link>
          <Link href="/developers" className="text-white text-[14px] opacity-85 hover:opacity-100 transition-opacity" data-testid="nav-api">API</Link>
        </div>

        <div className="flex items-center gap-3">
          {auth.isLoggedIn ? (
            <Button variant="ghost" className="text-white border border-white hover:bg-white/10" onClick={() => setLocation("/dashboard")} data-testid="nav-dashboard">
              Dashboard
            </Button>
          ) : (
            <Button variant="ghost" className="text-white border border-white hover:bg-white/10" onClick={() => setIsSignInOpen(true)} data-testid="nav-signin">
              Sign In
            </Button>
          )}
          <Button onClick={handleStartAssessment} className="bg-[#A65E46] text-white hover:bg-[#8B4F3B]" data-testid="nav-start-assessment">
            Start Assessment &rarr;
          </Button>
        </div>
      </nav>

      <DisclaimerModal open={isDisclaimerOpen} onOpenChange={setIsDisclaimerOpen} />
      {isSignInOpen && <SignInModal onClose={() => setIsSignInOpen(false)} />}
    </>
  );
}
