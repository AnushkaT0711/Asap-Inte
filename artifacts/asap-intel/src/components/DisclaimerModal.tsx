import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Checkbox } from "./ui/checkbox";
import { Button } from "./ui/button";
import { useState } from "react";
import { useLocation } from "wouter";

interface DisclaimerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DisclaimerModal({ open, onOpenChange }: DisclaimerModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [, setLocation] = useLocation();

  const handleContinue = () => {
    localStorage.setItem("disclaimerAccepted", "true");
    onOpenChange(false);
    setLocation("/assess");
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {
      // Do nothing on openChange if trying to close to prevent dismiss by clicking outside/esc
    }}>
      <DialogContent className="max-w-[500px] p-8 gap-6 [&>button]:hidden outline-none pointer-events-auto" onPointerDownOutside={(e) => e.preventDefault()} onEscapeKeyDown={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-[20px] font-medium text-[#07203F]">Important Notice Before You Proceed</DialogTitle>
        </DialogHeader>
        
        <p className="text-[14px] text-[#3D3630] leading-[1.8]">
          This website has been designed only for the purposes of dissemination of information; information which is otherwise available on the internet, and various public platforms. The content of this website is for informational purposes only. No material/information provided on this website should be construed as legal advice. This website is not an attempt to advertise or solicit clients, and does not seek to create or invite any lawyer-client relationship.
        </p>

        <div className="flex items-start space-x-3 mt-6">
          <Checkbox 
            id="terms" 
            checked={agreed} 
            onCheckedChange={(c) => setAgreed(c as boolean)} 
            className="mt-1 data-[state=checked]:bg-[#A65E46] data-[state=checked]:border-[#A65E46]"
            data-testid="disclaimer-checkbox"
          />
          <label 
            htmlFor="terms" 
            className="text-sm text-[#3D3630] leading-snug cursor-pointer"
          >
            I have read and understood the above. I agree that the information provided on this platform is for informational purposes only and does not constitute legal advice.
          </label>
        </div>

        <Button 
          className="w-full mt-2 bg-[#A65E46] text-white hover:bg-[#8B4F3B] disabled:bg-[#D9AA90] disabled:opacity-100" 
          disabled={!agreed}
          onClick={handleContinue}
          data-testid="disclaimer-continue"
        >
          I Understand — Continue to Assessment
        </Button>
      </DialogContent>
    </Dialog>
  );
}
