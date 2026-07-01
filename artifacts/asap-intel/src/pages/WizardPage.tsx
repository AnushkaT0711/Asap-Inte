import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { useAppContext } from "@/context/AppContext";
import { motion } from "framer-motion";
import { AlertTriangle, ChevronDown, DollarSign, RefreshCw, FileText, Zap, ArrowRight, GitBranch, Lock, Info } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const COUNTRIES = [
  "Singapore", "Mauritius", "United States", "United Kingdom", "Japan", "UAE", "Netherlands", "Germany", 
  "France", "South Korea", "Canada", "Australia", "Switzerland", "Luxembourg", "Ireland", "Sweden", 
  "Norway", "Denmark", "Finland", "Belgium", "Italy", "Spain", "Austria", "New Zealand", "Israel", 
  "Brazil", "Russia", "South Africa", "Kenya", "Nigeria", "Indonesia", "Malaysia", "Thailand", "Vietnam", 
  "Philippines", "Taiwan", "Hong Kong", "Macao", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman", 
  "Egypt", "Turkey", "Mexico", "Argentina", "Chile", "Poland", "Czech Republic", "Hungary", "Romania", 
  "Greece", "Portugal", "India (for NRI investments)", "China", "Pakistan", "Bangladesh", "Nepal", 
  "Bhutan", "Myanmar", "Afghanistan"
].sort();

const LAND_BORDER_COUNTRIES = ["China", "Pakistan", "Bangladesh", "Nepal", "Bhutan", "Myanmar", "Afghanistan"];
const ENHANCED_REVIEW_COUNTRIES = ["Taiwan", "Hong Kong", "Macao"];

function OtherHQMultiSelect({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = COUNTRIES.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    if (open && searchRef.current) searchRef.current.focus();
  }, [open]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggle = (country: string) => {
    onChange(value.includes(country) ? value.filter(c => c !== country) : [...value, country]);
  };

  const label = value.length === 0
    ? 'Which countries? (Select multiple)'
    : value.length === 1
      ? value[0]
      : `${value[0]} +${value.length - 1} more`;

  return (
    <div ref={containerRef} style={{ position: 'relative', marginTop: '8px' }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          height: '40px',
          border: '1px solid #E8E0D8',
          borderRadius: '8px',
          backgroundColor: 'white',
          textAlign: 'left',
          fontSize: '14px',
          color: value.length > 0 ? '#02000D' : '#7A6E66',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        <span>{label}</span>
        <ChevronDown size={16} color="#7A6E66" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.15s', flexShrink: 0 }} />
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 4px)',
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: 'white',
          border: '1px solid #E8E0D8',
          borderRadius: '8px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        }}>
          <div style={{ padding: '8px 8px 4px' }}>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search countries..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '6px 10px',
                border: '1px solid #E8E0D8',
                borderRadius: '6px',
                fontSize: '13px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
          <div style={{ overflowY: 'auto', maxHeight: '240px' }}>
            {filtered.length === 0 && (
              <div style={{ padding: '10px 12px', fontSize: '13px', color: '#7A6E66' }}>No countries found</div>
            )}
            {filtered.map(c => {
              const checked = value.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggle(c)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 12px',
                    fontSize: '14px',
                    color: '#02000D',
                    backgroundColor: checked ? '#FDF8F5' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'background-color 0.1s',
                  }}
                  onMouseEnter={e => { if (!checked) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F8F6F4'; }}
                  onMouseLeave={e => { if (!checked) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; }}
                >
                  <span style={{
                    width: '16px',
                    height: '16px',
                    border: checked ? '2px solid #A65E46' : '2px solid #C8BFBA',
                    borderRadius: '4px',
                    backgroundColor: checked ? '#A65E46' : 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.1s',
                  }}>
                    {checked && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </span>
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CountryDropdown({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = COUNTRIES.filter(c => c.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    if (open && searchRef.current) {
      searchRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        data-testid="country-dropdown-trigger"
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px',
          height: '40px',
          border: '1px solid #E8E0D8',
          borderRadius: '8px',
          backgroundColor: 'white',
          textAlign: 'left',
          fontSize: '14px',
          color: value ? '#02000D' : '#7A6E66',
          cursor: 'pointer',
          outline: 'none',
        }}
      >
        <span>{value || 'Select a country...'}</span>
        <ChevronDown size={16} color="#7A6E66" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.15s' }} />
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 4px)',
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: 'white',
          border: '1px solid #E8E0D8',
          borderRadius: '8px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
        }}>
          <div style={{ padding: '8px 8px 4px' }}>
            <input
              ref={searchRef}
              type="text"
              placeholder="Search countries..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              data-testid="country-search-input"
              style={{
                width: '100%',
                padding: '6px 10px',
                border: '1px solid #E8E0D8',
                borderRadius: '6px',
                fontSize: '13px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>
          <div style={{ overflowY: 'auto', maxHeight: '240px' }}>
            {filtered.length === 0 && (
              <div style={{ padding: '10px 12px', fontSize: '13px', color: '#7A6E66' }}>No countries found</div>
            )}
            {filtered.map(c => (
              <button
                key={c}
                type="button"
                data-testid={`country-option-${c.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => { onChange(c); setOpen(false); setSearch(''); }}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '8px 12px',
                  fontSize: '14px',
                  color: value === c ? '#A65E46' : '#02000D',
                  backgroundColor: value === c ? '#FDF8F5' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.1s',
                }}
                onMouseEnter={e => { if (value !== c) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F8F6F4'; }}
                onMouseLeave={e => { if (value !== c) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function WizardPage() {
  const [, setLocation] = useLocation();
  const { wizardData, setWizardData } = useAppContext();
  const [step, setStep] = useState(1);

  // Redirect if disclaimer not accepted
  useEffect(() => {
    if (localStorage.getItem("disclaimerAccepted") !== "true") {
      setLocation("/");
    }
  }, [setLocation]);

  const handleNext = () => setStep(s => Math.min(3, s + 1));
  const handleBack = () => setStep(s => Math.max(1, s - 1));

  const isStep1Valid = wizardData.originCountry && wizardData.investorType;
  const isStep2Valid = wizardData.instruments.length > 0 && wizardData.companyStage;
  const isStep3Valid = wizardData.sector && wizardData.route;

  const handleSubmit = () => {
    if (isStep3Valid) {
      setLocation("/processing");
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F0EC] py-12 px-6">
      <div className="max-w-[700px] mx-auto">
        
        {/* Progress Indicator */}
        <div className="flex justify-center items-center mb-12">
          <div className="flex items-center w-full max-w-[400px]">
            <StepIndicator number={1} label="Investor Profile" active={step >= 1} completed={step > 1} />
            <div className={`flex-1 h-px ${step > 1 ? 'bg-[#A65E46]' : 'bg-[#E8E0D8]'} mx-2`}></div>
            <StepIndicator number={2} label="Investment Structure" active={step >= 2} completed={step > 2} />
            <div className={`flex-1 h-px ${step > 2 ? 'bg-[#A65E46]' : 'bg-[#E8E0D8]'} mx-2`}></div>
            <StepIndicator number={3} label="Target Details" active={step >= 3} completed={step > 3} />
          </div>
        </div>

        {/* Content Card */}
        <div className="bg-white border border-[#E8E0D8] rounded-2xl p-8 md:p-12 shadow-sm">
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-[#02000D] mb-2 text-2xl font-semibold">Tell us about the investor</h2>
              <p className="text-[#7A6E66] mb-8 text-[15px]">This determines applicable regulatory routes and any special screening requirements.</p>

              <div className="space-y-8">
                {/* FIELD 1: Country */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Investor's country of origin <span className="text-[#EF4444]">*</span></Label>
                  <CountryDropdown
                    value={wizardData.originCountry}
                    onChange={(v) => setWizardData(prev => ({...prev, originCountry: v}))}
                  />

                  {LAND_BORDER_COUNTRIES.includes(wizardData.originCountry) && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#FEF3C7] border border-[#FCD34D] border-l-[3px] border-l-[#F59E0B] rounded-lg p-3.5 flex gap-3 mt-2">
                      <AlertTriangle size={16} className="text-[#D97706] shrink-0 mt-0.5" />
                      <p className="text-[13px] text-[#92400E] leading-relaxed">
                        <span className="font-semibold">Land-Border Country Detected</span> — Press Note 3 (2020) applies. Prior Government approval is required unless the investor meets the beneficial ownership and non-control criteria introduced under Press Note 2 (2026 Series). This will be fully analyzed in your journey.
                      </p>
                    </motion.div>
                  )}

                  {ENHANCED_REVIEW_COUNTRIES.includes(wizardData.originCountry) && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg p-3 flex gap-3 mt-2">
                      <p className="text-[12px] text-[#1E40AF] leading-relaxed">
                        <span className="font-semibold">Note:</span> Investments involving Taiwan or Hong Kong entities may be subject to enhanced regulatory review depending on beneficial ownership structure. This will be assessed in your journey.
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* FIELD 2: India Entity */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Label className="text-[13px] font-medium text-[#7A6E66]">Does the investor have an existing registered entity in India?</Label>
                    <div title="If the investor already operates in India through a registered entity, the investment may flow through downstream investment rules rather than direct FDI. This affects applicable compliance requirements." className="cursor-help">
                      <Info size={14} className="text-[#7A6E66]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                      "No — This is a new investment",
                      "Yes — Wholly Owned Subsidiary (WOS)",
                      "Yes — Branch Office",
                      "Yes — Liaison / Representative Office",
                      "Yes — Joint Venture (with Indian partner)",
                    ].map(opt => {
                      const isSelected = wizardData.hasIndiaEntity.includes(opt);
                      const isExclusive = opt === "No — This is a new investment";
                      return (
                        <div 
                          key={opt}
                          onClick={() => {
                            if (isExclusive) {
                              setWizardData(prev => ({...prev, hasIndiaEntity: isSelected ? [] : [opt]}));
                            } else {
                              setWizardData(prev => {
                                const filtered = prev.hasIndiaEntity.filter(e => e !== "No — This is a new investment");
                                return {...prev, hasIndiaEntity: filtered.includes(opt) ? filtered.filter(e => e !== opt) : [...filtered, opt]};
                              });
                            }
                          }}
                          className={`border rounded-lg p-3 cursor-pointer text-[13px] transition-colors flex items-center gap-2 ${
                            isSelected
                              ? 'border-[#A65E46] border-2 bg-[#FDF8F5] text-[#A65E46] font-medium' 
                              : 'border-[#E8E0D8] hover:border-[#D9AA90] text-[#3D3630]'
                          }`}
                        >
                          <span style={{
                            width: '15px', height: '15px', flexShrink: 0,
                            border: isSelected ? '2px solid #A65E46' : '2px solid #C8BFBA',
                            borderRadius: '3px',
                            backgroundColor: isSelected ? '#A65E46' : 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            {isSelected && (
                              <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                                <path d="M1 3.5L3 5.5L8 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            )}
                          </span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* FIELD 3: Other HQ */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Label className="text-[13px] font-medium text-[#7A6E66]">Does the investor have registered headquarters in any other country?</Label>
                    <div title="Investors routing investment through third countries (e.g., Mauritius, Singapore holding companies) may have different regulatory treatment depending on the ultimate beneficial owner's origin." className="cursor-help">
                      <Info size={14} className="text-[#7A6E66]" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="other-hq" 
                      checked={wizardData.hasOtherHQ} 
                      onCheckedChange={(c) => setWizardData(prev => ({...prev, hasOtherHQ: c}))} 
                    />
                    <Label htmlFor="other-hq">{wizardData.hasOtherHQ ? "Yes" : "No"}</Label>
                  </div>
                  
                  {wizardData.hasOtherHQ && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                      <OtherHQMultiSelect
                        value={wizardData.otherCountries}
                        onChange={(v) => setWizardData(prev => ({...prev, otherCountries: v}))}
                      />
                    </motion.div>
                  )}
                </div>

                {/* FIELD 4: Investor Type */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Investor type <span className="text-[#EF4444]">*</span></Label>
                  <div className="flex flex-wrap gap-2">
                    {["PE / VC Fund", "Strategic MNC", "Family Office", "Sovereign Wealth Fund", "Individual Investor"].map(opt => (
                      <button
                        key={opt}
                        onClick={() => setWizardData(prev => ({...prev, investorType: opt}))}
                        className={`px-4 py-2 text-[14px] rounded-md transition-colors border ${
                          wizardData.investorType === opt 
                            ? 'bg-[#07203F] text-white border-[#07203F]' 
                            : 'bg-white text-[#3D3630] border-[#E8E0D8] hover:bg-gray-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <Button 
                    onClick={handleNext} 
                    disabled={!isStep1Valid}
                    className="bg-[#A65E46] text-white hover:bg-[#8B4F3B]"
                  >
                    Continue &rarr;
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-[#02000D] mb-2 text-2xl font-semibold">Define the investment structure</h2>
              <p className="text-[#7A6E66] mb-8 text-[15px]">Instrument type and ownership percentage determine FEMA pricing guidelines and sectoral cap compliance.</p>

              <div className="space-y-8">
                {/* FIELD 1: Instrument */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Investment Instrument <span className="text-[#EF4444]">*</span> <span className="font-normal text-[#B0A89E]">(select all that apply)</span></Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { id: "Equity Shares", icon: DollarSign, desc: "Standard ownership shares in the company" },
                      { id: "Preference Shares (CCPS)", icon: RefreshCw, desc: "Compulsorily convertible — most common for institutional investors" },
                      { id: "Convertible Debentures (CCDs)", icon: FileText, desc: "Debt converting mandatorily to equity on specified terms" },
                      { id: "Convertible Note", icon: Zap, desc: "Available for DPIIT-recognized startups (min ₹25L per tranche)" }
                    ].map(opt => {
                      const isSelected = wizardData.instruments.includes(opt.id);
                      return (
                        <div 
                          key={opt.id}
                          onClick={() => setWizardData(prev => {
                            const current = prev.instruments;
                            return {...prev, instruments: current.includes(opt.id) ? current.filter(i => i !== opt.id) : [...current, opt.id]};
                          })}
                          className={`border rounded-xl p-4 cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-[#A65E46] border-2 bg-[#FDF8F5]' 
                              : 'border-[#E8E0D8] hover:border-[#D9AA90] bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <opt.icon size={16} className={isSelected ? "text-[#A65E46]" : "text-[#7A6E66]"} />
                            <span className={`font-medium text-[14px] flex-1 ${isSelected ? "text-[#A65E46]" : "text-[#02000D]"}`}>{opt.id}</span>
                            <span style={{
                              width: '15px', height: '15px', flexShrink: 0,
                              border: isSelected ? '2px solid #A65E46' : '2px solid #C8BFBA',
                              borderRadius: '3px',
                              backgroundColor: isSelected ? '#A65E46' : 'white',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                              {isSelected && (
                                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                                  <path d="M1 3.5L3 5.5L8 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              )}
                            </span>
                          </div>
                          <p className="text-[12px] text-[#7A6E66]">{opt.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* FIELD 2: Ownership */}
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center">
                    <Label className="text-[13px] font-medium text-[#7A6E66]">Proposed ownership after investment (fully diluted basis)</Label>
                    <div className="flex items-center w-24">
                      <Input 
                        type="number" 
                        min="1" max="100" 
                        value={wizardData.ownershipPct} 
                        onChange={(e) => setWizardData(prev => ({...prev, ownershipPct: Number(e.target.value)}))}
                        className="text-right pr-6"
                      />
                      <span className="absolute right-[4.5rem] text-[#7A6E66]">%</span>
                    </div>
                  </div>
                  
                  <Slider 
                    value={[wizardData.ownershipPct]} 
                    min={1} max={100} step={1}
                    onValueChange={([val]) => setWizardData(prev => ({...prev, ownershipPct: val}))}
                    className="py-2"
                  />
                  
                  <div className="flex justify-between text-[11px] text-[#7A6E66] px-1 relative h-6">
                    <span className="absolute left-[26%] -translate-x-1/2 flex flex-col items-center">
                      <div className="w-px h-1.5 bg-[#E8E0D8] mb-1"></div>
                      26% (Significant minority)
                    </span>
                    <span className="absolute left-[49%] -translate-x-1/2 flex flex-col items-center">
                      <div className="w-px h-1.5 bg-[#E8E0D8] mb-1"></div>
                      49% (Sectoral cap)
                    </span>
                    <span className="absolute left-[74%] -translate-x-1/2 flex flex-col items-center">
                      <div className="w-px h-1.5 bg-[#E8E0D8] mb-1"></div>
                      74% (Insurance/Banking)
                    </span>
                    <span className="absolute right-0 flex flex-col items-end">
                      <div className="w-px h-1.5 bg-[#E8E0D8] mb-1"></div>
                      100%
                    </span>
                  </div>
                </div>

                {/* FIELD 3: Stage */}
                <div className="space-y-3 pt-4">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Stage of Target Company <span className="text-[#EF4444]">*</span></Label>
                  <div className="flex flex-col gap-3">
                    {[
                      { id: "Startup (Unlisted, Early-Stage)", desc: "DPIIT-recognized or incorporated within last 10 years" },
                      { id: "Established (Unlisted, Profitable)", desc: "Private company with revenue and operations" },
                      { id: "Listed Company (BSE / NSE)", desc: "Shares traded on a recognized Indian stock exchange — SEBI norms apply" }
                    ].map(opt => (
                      <div 
                        key={opt.id}
                        onClick={() => setWizardData(prev => ({...prev, companyStage: opt.id}))}
                        className={`border rounded-xl p-4 cursor-pointer transition-colors ${
                          wizardData.companyStage === opt.id 
                            ? 'border-[#A65E46] border-2 bg-[#FDF8F5]' 
                            : 'border-[#E8E0D8] hover:border-[#D9AA90] bg-white'
                        }`}
                      >
                        <span className={`font-medium text-[14px] ${wizardData.companyStage === opt.id ? "text-[#A65E46]" : "text-[#02000D]"}`}>{opt.id}</span>
                        <p className="text-[12px] text-[#7A6E66] mt-1">{opt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between pt-6">
                  <Button variant="ghost" onClick={handleBack} className="text-[#3D3630]">
                    &larr; Back
                  </Button>
                  <Button 
                    onClick={handleNext} 
                    disabled={!isStep2Valid}
                    className="bg-[#A65E46] text-white hover:bg-[#8B4F3B]"
                  >
                    Next &rarr;
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-[#02000D] mb-2 text-2xl font-semibold">Target sector and investment route</h2>
              <p className="text-[#7A6E66] mb-8 text-[15px]">Sectoral caps and conditions vary significantly. We will check CCI merger control thresholds automatically.</p>

              <div className="space-y-8">
                {/* FIELD 1: Sector */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Target Sector <span className="text-[#EF4444]">*</span></Label>
                  <Select value={wizardData.sector} onValueChange={(v) => setWizardData(prev => ({...prev, sector: v}))}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select target sector..." />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      <SelectGroup>
                        <div className="px-2 py-1.5 text-xs font-semibold text-[#7A6E66] uppercase bg-gray-50">Higher Complexity Sectors</div>
                        <SelectItem value="Fintech / NBFC / Payment Aggregator">Fintech / NBFC / Payment Aggregator</SelectItem>
                        <SelectItem value="Insurance (Life or Non-Life)">Insurance (Life or Non-Life)</SelectItem>
                        <SelectItem value="Defence Manufacturing">Defence Manufacturing</SelectItem>
                        <SelectItem value="Pharmaceuticals (Brownfield Acquisition)">Pharmaceuticals (Brownfield Acquisition)</SelectItem>
                        <SelectItem value="Broadcasting / Print Media">Broadcasting / Print Media</SelectItem>
                        <SelectItem value="Satellites and Space Technology">Satellites and Space Technology</SelectItem>
                        <SelectItem value="Banking (Private Sector)">Banking (Private Sector)</SelectItem>

                        <div className="px-2 py-1.5 text-xs font-semibold text-[#7A6E66] uppercase bg-gray-50 mt-2">Standard Sectors</div>
                        <SelectItem value="IT / Software / SaaS">IT / Software / SaaS</SelectItem>
                        <SelectItem value="E-commerce (Marketplace Model)">E-commerce (Marketplace Model)</SelectItem>
                        <SelectItem value="Manufacturing (General)">Manufacturing (General)</SelectItem>
                        <SelectItem value="Healthcare Services">Healthcare Services</SelectItem>
                        <SelectItem value="Renewable Energy">Renewable Energy</SelectItem>
                        <SelectItem value="Telecom Services">Telecom Services</SelectItem>
                        <SelectItem value="Real Estate / Construction Development">Real Estate / Construction Development</SelectItem>
                        <SelectItem value="Retail (Single Brand)">Retail (Single Brand)</SelectItem>
                        <SelectItem value="Retail (Multi-Brand)">Retail (Multi-Brand)</SelectItem>
                        <SelectItem value="Logistics and Warehousing">Logistics and Warehousing</SelectItem>
                        <SelectItem value="Education Services">Education Services</SelectItem>
                        <SelectItem value="Food Processing">Food Processing</SelectItem>
                        <SelectItem value="Hospitality and Tourism">Hospitality and Tourism</SelectItem>
                        <SelectItem value="Aviation (Airlines / Ground Handling)">Aviation (Airlines / Ground Handling)</SelectItem>
                        <SelectItem value="Agriculture and Allied Activities">Agriculture and Allied Activities</SelectItem>

                        <div className="px-2 py-1.5 text-xs font-semibold text-[#7A6E66] uppercase bg-gray-50 mt-2">Other</div>
                        <SelectItem value="Other">Other (please describe in comments below)</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>

                {/* FIELD 2: Route */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Route of Investment <span className="text-[#EF4444]">*</span></Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div 
                      onClick={() => setWizardData(prev => ({...prev, route: "Direct"}))}
                      className={`border rounded-xl p-4 cursor-pointer transition-colors ${
                        wizardData.route === "Direct" 
                          ? 'border-[#A65E46] border-2 bg-[#FDF8F5]' 
                          : 'border-[#E8E0D8] hover:border-[#D9AA90] bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <ArrowRight size={18} className={wizardData.route === "Direct" ? "text-[#A65E46]" : "text-[#7A6E66]"} />
                        <span className={`font-medium text-[14px] ${wizardData.route === "Direct" ? "text-[#A65E46]" : "text-[#02000D]"}`}>Direct Investment</span>
                      </div>
                      <p className="text-[12px] text-[#7A6E66]">The investor directly acquires shares in the Indian target company.</p>
                    </div>

                    <div 
                      onClick={() => setWizardData(prev => ({...prev, route: "Indirect"}))}
                      className={`border rounded-xl p-4 cursor-pointer transition-colors relative ${
                        wizardData.route === "Indirect" 
                          ? 'border-[#A65E46] border-2 bg-[#FDF8F5]' 
                          : 'border-[#E8E0D8] hover:border-[#D9AA90] bg-white'
                      }`}
                    >
                      <div className="absolute top-4 right-4" title="Downstream investment rules apply when a foreign-owned Indian entity invests in another Indian company. The same FDI sectoral caps and FEMA pricing guidelines apply to the downstream leg.">
                        <Info size={14} className="text-[#7A6E66] cursor-help" />
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <GitBranch size={18} className={wizardData.route === "Indirect" ? "text-[#A65E46]" : "text-[#7A6E66]"} />
                        <span className={`font-medium text-[14px] ${wizardData.route === "Indirect" ? "text-[#A65E46]" : "text-[#02000D]"}`}>Indirect Investment (via Holding Entity)</span>
                      </div>
                      <p className="text-[12px] text-[#7A6E66]">Investment is routed through an intermediary holding company.</p>
                    </div>
                  </div>
                </div>

                {/* FIELD 3: Context */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Additional Context (Optional)</Label>
                  <div className="relative">
                    <Textarea 
                      placeholder="E.g., specific business activities, existing FDI history, pending regulatory approvals, convertibility timelines..."
                      value={wizardData.additionalContext}
                      onChange={(e) => {
                        if (e.target.value.length <= 350) {
                          setWizardData(prev => ({...prev, additionalContext: e.target.value}));
                        }
                      }}
                      className="min-h-[100px] resize-none pb-6"
                    />
                    <span className="absolute bottom-2 right-3 text-[11px] text-[#7A6E66]">
                      {wizardData.additionalContext.length} / 350
                    </span>
                  </div>
                </div>

                {/* FIELD 4: Deal Value */}
                <div className="space-y-3">
                  <Label className="text-[13px] font-medium text-[#7A6E66]">Approximate deal value <span className="font-normal">(Optional — used for CCI merger control assessment)</span></Label>
                  <div className="flex gap-2">
                    <Select value={wizardData.dealCurrency} onValueChange={(v) => setWizardData(prev => ({...prev, dealCurrency: v}))}>
                      <SelectTrigger className="w-[100px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="SGD">SGD</SelectItem>
                        <SelectItem value="AED">AED</SelectItem>
                        <SelectItem value="JPY">JPY</SelectItem>
                        <SelectItem value="CHF">CHF</SelectItem>
                        <SelectItem value="AUD">AUD</SelectItem>
                        <SelectItem value="CAD">CAD</SelectItem>
                        <SelectItem value="HKD">HKD</SelectItem>
                        <SelectItem value="INR">INR</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input 
                      type="number" 
                      placeholder="e.g., 5000000"
                      value={wizardData.dealValue || ''}
                      onChange={(e) => setWizardData(prev => ({...prev, dealValue: e.target.value ? Number(e.target.value) : null}))}
                      className="flex-1"
                    />
                  </div>
                  <p className="text-[12px] text-[#7A6E66]">Deals exceeding ₹2,000 Cr (~USD 240M) may require mandatory pre-merger notification to the Competition Commission of India (CCI).</p>
                </div>

                <div className="pt-6 flex flex-col gap-4">
                  <div className="flex justify-between items-center w-full">
                    <Button variant="ghost" onClick={handleBack} className="text-[#3D3630]">
                      &larr; Back
                    </Button>
                    <Button 
                      onClick={handleSubmit} 
                      disabled={!isStep3Valid}
                      className="bg-[#A65E46] text-white hover:bg-[#8B4F3B] flex items-center gap-2"
                    >
                      Analyze My FDI Position <ArrowRight size={16} />
                    </Button>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7A6E66]">
                    <Lock size={12} />
                    <span>Your inputs are processed securely. We do not store personal data without consent.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}

function StepIndicator({ number, label, active, completed }: { number: number, label: string, active: boolean, completed: boolean }) {
  return (
    <div className="flex flex-col items-center relative">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold z-10 transition-colors ${
        completed ? 'bg-[#A65E46] text-white' : 
        active ? 'bg-[#07203F] text-white' : 
        'bg-white border border-[#E8E0D8] text-[#7A6E66]'
      }`}>
        {completed ? "✓" : number}
      </div>
      <span className={`absolute top-10 text-[11px] whitespace-nowrap font-medium ${
        active || completed ? 'text-[#02000D]' : 'text-[#7A6E66]'
      }`}>
        {label}
      </span>
    </div>
  );
}
