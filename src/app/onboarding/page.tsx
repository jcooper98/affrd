"use client";

import { useOnboarding } from "./_state/OnboardingContext";
import StepBasic from "./components/StepBasic";
import StepEmployment from "./components/StepEmployment";
import StepCredit from "./components/StepCredit";
import StepDebts from "./components/StepDebts";
import StepAssets from "./components/StepAssets";

import StepLifestyle from "./components/StepLifestyle";
import StepFutureEvents from "./components/StepFutureEvents";
import StepPurchaseIntent from "./components/StepPurchaseIntent";
import StepUpload from "./components/StepUpload";
import StepReview from "./components/StepReview";
import StepConsent from "./components/StepConsent";

export default function OnboardingPage() {
  const { step } = useOnboarding();
  
  switch (step) {
    case "basic":
      return <StepBasic />;
    case "employment":
      return <StepEmployment />;
    case "credit":
      return <StepCredit />;
    case "debts":
      return <StepDebts />;
    case "assets":
      return <StepAssets />;
    case "lifestyle":
      return <StepLifestyle />;
    case "future_events":
      return <StepFutureEvents />;
    case "purchase_intent":
      return <StepPurchaseIntent />;
    case "upload":
      return <StepUpload />;
    case "review":
      return <StepReview />;
    case "consent":
      return <StepConsent />;
    default:
      return <StepBasic />;
  }
}
