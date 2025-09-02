"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { PreapprovalIntake } from "@/models/onboarding";

export type StepKey =
  | "basic"
  | "employment"
  | "credit"
  | "debts"
  | "assets"
  | "lifestyle"
  | "future_events"
  | "purchase_intent"
  | "upload"
  | "review"
  | "consent";

export const STEP_ORDER: StepKey[] = [
  "basic",
  "employment", 
  "credit",
  "debts",
  "assets",
  "lifestyle",
  "future_events",
  "purchase_intent",
  "upload",
  "review",
  "consent",
];

type OnboardingContextValue = {
  data: PreapprovalIntake;
  setData: (updater: (prev: PreapprovalIntake) => PreapprovalIntake) => void;
  step: StepKey;
  setStep: (s: StepKey) => void;
  next: () => void;
  prev: () => void;
  uploadedFiles: File[];
  setUploadedFiles: (files: File[]) => void;
};

const Ctx = createContext<OnboardingContextValue | null>(null);

export function useOnboarding() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useOnboarding must be used within OnboardingProvider");
  return ctx;
}

export function OnboardingProvider({ initial, children }: { initial: PreapprovalIntake; children: React.ReactNode }) {
  const [data, setDataState] = useState<PreapprovalIntake>(initial);
  const [stepIdx, setStepIdx] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const value = useMemo<OnboardingContextValue>(() => ({
    data,
    setData: (updater) => setDataState((prev) => updater(prev)),
    step: STEP_ORDER[stepIdx],
    setStep: (s) => setStepIdx(Math.max(0, STEP_ORDER.indexOf(s))),
    next: () => setStepIdx((i) => Math.min(i + 1, STEP_ORDER.length - 1)),
    prev: () => setStepIdx((i) => Math.max(i - 1, 0)),
    uploadedFiles,
    setUploadedFiles,
  }), [data, stepIdx, uploadedFiles]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
