import { createContext, useContext, useState, ReactNode } from 'react';

export interface WizardData {
  originCountry: string;
  hasIndiaEntity: string;
  indiaEntityType: string;
  hasOtherHQ: boolean;
  otherCountries: string[];
  investorType: string;
  instrument: string;
  ownershipPct: number;
  companyStage: string;
  sector: string;
  route: string;
  additionalContext: string;
  dealValue: number | null;
  dealCurrency: 'USD' | 'INR';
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

interface AppContextType {
  wizardData: WizardData;
  setWizardData: React.Dispatch<React.SetStateAction<WizardData>>;
  auth: AuthState;
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
  selectedPlan: PlanState | null;
  setSelectedPlan: React.Dispatch<React.SetStateAction<PlanState | null>>;
}

const defaultWizardData: WizardData = {
  originCountry: '',
  hasIndiaEntity: 'No — This is a new investment',
  indiaEntityType: '',
  hasOtherHQ: false,
  otherCountries: [],
  investorType: '',
  instrument: '',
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

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [wizardData, setWizardData] = useState<WizardData>(defaultWizardData);
  const [auth, setAuth] = useState<AuthState>(defaultAuth);
  const [selectedPlan, setSelectedPlan] = useState<PlanState | null>(null);

  return (
    <AppContext.Provider
      value={{
        wizardData,
        setWizardData,
        auth,
        setAuth,
        selectedPlan,
        setSelectedPlan,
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
