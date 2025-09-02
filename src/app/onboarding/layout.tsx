"use client";

import { OnboardingProvider, STEP_ORDER, type StepKey } from "./_state/OnboardingContext";
import type { PreapprovalIntake } from "@/models/onboarding";
import Link from "next/link";
import { useMemo } from "react";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  const initial: PreapprovalIntake = useMemo(() => ({
    basic: { 
      full_legal_name: "", 
      email: "", 
      mobile_number: "", 
      current_address_street: "", 
      current_address_city: "", 
      current_address_state: "", 
      current_address_zip: "", 
      date_of_birth: "", 
      citizenship_status: "US_CITIZEN", 
      marital_status: "SINGLE", 
      has_coborrower: false 
    },
    employment: { 
      employment_status: "EMPLOYED", 
      job_title: "", 
      employer_name: "", 
      years_at_current_job: 0, 
      monthly_gross_income: 0, 
      monthly_net_income: 0,
      has_other_income: false 
    },
    credit: { 
      estimated_credit_score_range: "_680_739", 
      had_bankruptcy_or_foreclosure_7y: false, 
      has_major_debts_in_collections: false 
    },
    debts: { 
      monthly_housing_cost: 0, 
      monthly_auto_payments: 0, 
      monthly_credit_card_payments: 0, 
      monthly_student_loan_payments: 0, 
      monthly_childcare_or_support: 0, 
      other_recurring_expenses: 0,
      monthly_food_groceries: 0,
      monthly_utilities_internet: 0,
      monthly_transportation: 0,
      monthly_healthcare: 0,
      monthly_subscriptions_digital: 0,
    },
    assets: { 
      current_down_payment_savings: 0, 
      funds_location: [] 
    },
    lifestyle: {
      travel_regularly: false,
      maintain_dining_entertainment: false,
      willing_to_cut_discretionary: false,
    },
    future_events: {
      planned_major_expenses_2_5y: "",
      expecting_child_dependent: false,
      anticipate_job_change_relocation: false,
    },
    purchase_intent: {
      working_with_realtor: false,
      started_touring_homes: false,
      home_picked_or_under_contract: false,
      spoken_to_lenders_60d: false,
      estimated_home_price_range: "",
      property_type: "SINGLE_FAMILY",
      timeline_to_purchase: "_3_6M",
      dependent_on_selling_current_home: false,
    },
    uploads: undefined,
    consent: { 
      agree_contacted_by_lenders: false, 
      certify_info_is_accurate: false 
    },
  }), []);

    const stepLabels = {
    basic: "Basic Info",
    employment: "Employment & Income",
    credit: "Credit Profile",
    debts: "Debts & Expenses",
    assets: "Assets & Down Payment",
    lifestyle: "Lifestyle Priorities",
    future_events: "Future Life Events",
    purchase_intent: "Purchase Intent & Stage",
    upload: "Upload Documents",
    review: "Review & Edit",
    consent: "Consent & Submit"
  };

  return (
    <OnboardingProvider initial={initial}>
      <div className="min-h-screen" style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)" }}>
        <div className="mx-auto" style={{ maxWidth: 1200 }}>
          <header className="flex items-center justify-between p-6">
            <Link href="/" className="text-lg font-semibold">Afford</Link>
            <nav className="text-sm" style={{ color: "var(--text-secondary)" }}>Pre-Approval Intake</nav>
          </header>
          <div className="grid gap-6 p-6" style={{ gridTemplateColumns: "280px 1fr" }}>
            <aside>
              <ol className="space-y-2 text-sm">
                {STEP_ORDER.map((s: StepKey, idx) => (
                  <li key={s} className="px-3 py-2 rounded" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
                    {idx + 1}. {stepLabels[s]}
                  </li>
                ))}
              </ol>
            </aside>
            <main>{children}</main>
          </div>
        </div>
      </div>
    </OnboardingProvider>
  );
}
