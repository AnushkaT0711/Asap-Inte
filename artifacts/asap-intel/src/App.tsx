import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider } from "@/context/AppContext";

import LandingPage from "@/pages/LandingPage";
import WizardPage from "@/pages/WizardPage";
import ProcessingPage from "@/pages/ProcessingPage";
import ReportPreviewPage from "@/pages/ReportPreviewPage";
import PricingPage from "@/pages/PricingPage";
import PaymentPage from "@/pages/PaymentPage";
import FullReportPage from "@/pages/FullReportPage";
import DashboardPage from "@/pages/DashboardPage";
import DeveloperPage from "@/pages/DeveloperPage";
import PublicDevelopersPage from "@/pages/PublicDevelopersPage";
import JourneyPage from "@/pages/JourneyPage";
import AdvisoryFirmsPage from "@/pages/AdvisoryFirmsPage";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/assess" component={WizardPage} />
      <Route path="/processing" component={ProcessingPage} />
      <Route path="/report-preview" component={ReportPreviewPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/payment" component={PaymentPage} />
      <Route path="/report" component={FullReportPage} />
      <Route path="/journey" component={JourneyPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/dashboard/developer" component={DeveloperPage} />
      <Route path="/developers" component={PublicDevelopersPage} />
      <Route path="/advisory-firms" component={AdvisoryFirmsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AppProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
