import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Checkbox } from "./ui/checkbox";
import { useState } from "react";
import { useLocation } from "wouter";

interface DisclaimerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DisclaimerModal({ open, onOpenChange }: DisclaimerModalProps) {
  const [isChecked, setIsChecked] = useState(false);
  const [, setLocation] = useLocation();

  const handleContinue = () => {
    if (!isChecked) return;
    localStorage.setItem("disclaimerAccepted", "true");
    onOpenChange(false);
    setLocation("/assess");
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="max-w-[500px] p-0 gap-0 [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <div className="overflow-y-auto max-h-[80vh] p-8">
          <DialogHeader className="mb-5">
            <DialogTitle className="text-[20px] font-medium text-[#07203F] leading-snug">
              Important Notice Before You Proceed
            </DialogTitle>
          </DialogHeader>

          <p className="text-[14px] text-[#3D3630] leading-[1.8]">
            This website has been designed only for the purposes of dissemination of information; information which is otherwise available on the internet, and various public platforms. The content of this website is for informational purposes only. No material/information provided on this website should be construed as legal advice. This website is not an attempt to advertise or solicit clients, and does not seek to create or invite any lawyer-client relationship.
          </p>

          <div className="flex items-start gap-3 mt-6">
            <Checkbox
              id="disclaimer-check"
              checked={isChecked}
              onCheckedChange={(val) => setIsChecked(val === true)}
              className="mt-0.5 shrink-0 data-[state=checked]:bg-[#A65E46] data-[state=checked]:border-[#A65E46]"
              data-testid="disclaimer-checkbox"
            />
            <label
              htmlFor="disclaimer-check"
              className="text-[13px] text-[#3D3630] leading-[1.6] cursor-pointer select-none"
            >
              I have read and understood the above. I agree that the information provided on this platform is for informational purposes only and does not constitute legal advice.
            </label>
          </div>

          <button
            onClick={handleContinue}
            disabled={!isChecked}
            data-testid="disclaimer-continue"
            style={{
              width: "100%",
              marginTop: "24px",
              padding: "14px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 500,
              color: "#ffffff",
              border: "none",
              backgroundColor: isChecked ? "#A65E46" : "#D9AA90",
              cursor: isChecked ? "pointer" : "not-allowed",
              opacity: isChecked ? 1 : 0.7,
              transition: "background-color 0.15s, opacity 0.15s",
            }}
          >
            I Understand — Continue to Assessment
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
