import { createContext, useContext, useState, ReactNode } from 'react';

export interface WizardData {
  originCountry: string;
  hasIndiaEntity: string[];
  indiaEntityType: string;
  hasOtherHQ: boolean;
  otherCountries: string[];
  investorType: string;
  instruments: string[];
  ownershipPct: number;
  companyStage: string;
  sector: string;
  route: string;
  additionalContext: string;
  dealValue: number | null;
  dealCurrency: string;
}

export interface AuthState {
  isLoggedIn: boolean;
  userName: string;
  userEmail: string;
}

export interface PlanState {
  plan: 'standard' | 'comprehensive';
  price: number;
}

export interface JourneyTimeline {
  label: string;
  deadline: string;
  authority: string;
  mandatory: boolean;
  dayOffset: number;
  status: 'done' | 'upcoming' | 'urgent';
}

export interface JourneyData {
  scenarioSummary: string;
  overallVerdict: 'PERMITTED' | 'CONDITIONAL' | 'RESTRICTED' | 'PROHIBITED';
  verdictColor: 'green' | 'amber' | 'red';
  complexityScore: 'LOW' | 'MEDIUM' | 'HIGH';
  complexityReason: string;
  topFlags: string[];
  phase1: {
    route: string;
    sectorCap: { maxAllowed: string; proposed: string; status: string; statusColor: string; notes: string } | string;
    regulatorMap: { name: string; applicable: boolean }[];
    landBorderFlag: boolean;
  };
  phase2: {
    instrumentAnalysis: { chosenInstrument: string; femaClassification: string; pricingRule: string; validityNote: string } | string;
    valuationRequirement: { required: boolean; certifiedBy: string; methodology: string; validityDays: number; note: string } | string;
    keyConditions: Array<{ title: string; severity: string; detail: string } | string>;
  };
  phase3: {
    cciAssessment: { applicable: boolean; verdict: string; verdictColor: string; explanation: string } | string;
    timeline: JourneyTimeline[];
  };
  phase4: {
    keyRisks: Array<{ risk: string; severity: string } | string>;
    nextSteps: Array<{ step: string; timeframe: string } | string>;
    cannotDetermine: string[];
    lawyerNeededFor: string[];
  };
}

export type SubscriptionTier = 'free' | 'dashboard' | 'all_access';

interface AppContextType {
  wizardData: WizardData;
  setWizardData: React.Dispatch<React.SetStateAction<WizardData>>;
  auth: AuthState;
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
  selectedPlan: PlanState | null;
  setSelectedPlan: React.Dispatch<React.SetStateAction<PlanState | null>>;
  journeyData: JourneyData | null;
  setJourneyData: React.Dispatch<React.SetStateAction<JourneyData | null>>;
  subscription: SubscriptionTier;
  setSubscription: (tier: SubscriptionTier) => void;
}

const defaultWizardData: WizardData = {
  originCountry: '',
  hasIndiaEntity: [],
  indiaEntityType: '',
  hasOtherHQ: false,
  otherCountries: [],
  investorType: '',
  instruments: [],
  ownershipPct: 40,
  companyStage: '',
  sector: '',
  route: '',
  additionalContext: '',
  dealValue: null,
  dealCurrency: 'USD',
};

const defaultAuth: AuthState = {
  isLoggedIn: false,
  userName: '',
  userEmail: '',
};

function loadSubscription(): SubscriptionTier {
  const stored = localStorage.getItem('asapintel_subscription');
  if (stored === 'dashboard' || stored === 'all_access') return stored;
  return 'free';
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [wizardData, setWizardData] = useState<WizardData>(defaultWizardData);
  const [auth, setAuth] = useState<AuthState>(defaultAuth);
  const [selectedPlan, setSelectedPlan] = useState<PlanState | null>(null);
  const [journeyData, setJourneyData] = useState<JourneyData | null>(null);
  const [subscription, setSubscriptionState] = useState<SubscriptionTier>(loadSubscription);

  const setSubscription = (tier: SubscriptionTier) => {
    localStorage.setItem('asapintel_subscription', tier);
    setSubscriptionState(tier);
  };

  return (
    <AppContext.Provider
      value={{
        wizardData,
        setWizardData,
        auth,
        setAuth,
        selectedPlan,
        setSelectedPlan,
        journeyData,
        setJourneyData,
        subscription,
        setSubscription,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
