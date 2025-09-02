"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Currency } from "./ui";

export default function StepDebts() {
  const { data, setData, next, prev } = useOnboarding();
  const d = data.debts;

  return (
    <Card title="Debts & Expenses" subtitle="All monthly recurring payments and living expenses">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>
            Debt Payments
          </h3>
          <div className="space-y-3">
            <Currency 
              label="Monthly Housing Cost (Rent or Mortgage)" 
              value={String(d.monthly_housing_cost)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_housing_cost: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Monthly Auto Loan/Lease Payments" 
              value={String(d.monthly_auto_payments)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_auto_payments: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Monthly Credit Card Payments (minimum)" 
              value={String(d.monthly_credit_card_payments)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_credit_card_payments: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Monthly Student Loan Payments" 
              value={String(d.monthly_student_loan_payments)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_student_loan_payments: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Monthly Childcare or Alimony/Support Payments" 
              value={String(d.monthly_childcare_or_support)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_childcare_or_support: Number(e.target.value) } }))} 
            />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-3" style={{ color: "var(--text-primary)" }}>
            Lifestyle & Living Expenses
          </h3>
          <div className="space-y-3">
            <div className="grid md:grid-cols-2 gap-3">
              <Currency 
                label="Monthly Food & Groceries" 
                value={String(d.monthly_food_groceries)} 
                onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_food_groceries: Number(e.target.value) } }))} 
              />
              <Currency 
                label="Utilities & Internet" 
                value={String(d.monthly_utilities_internet)} 
                onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_utilities_internet: Number(e.target.value) } }))} 
              />
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              <Currency 
                label="Transportation (fuel, insurance, maintenance)" 
                value={String(d.monthly_transportation)} 
                onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_transportation: Number(e.target.value) } }))} 
              />
              <Currency 
                label="Healthcare premiums + out-of-pocket" 
                value={String(d.monthly_healthcare)} 
                onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_healthcare: Number(e.target.value) } }))} 
              />
            </div>
            <Currency 
              label="Subscriptions & recurring digital services" 
              value={String(d.monthly_subscriptions_digital)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, monthly_subscriptions_digital: Number(e.target.value) } }))} 
            />
            <Currency 
              label="Other Recurring Monthly Expenses" 
              value={String(d.other_recurring_expenses)} 
              onChange={(e) => setData((data) => ({ ...data, debts: { ...data.debts, other_recurring_expenses: Number(e.target.value) } }))} 
            />
          </div>
        </div>

        <div className="pt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          💡 <strong>Why detailed expenses matter:</strong> Most calculators only look at debt payments, 
          but real affordability depends on your complete spending picture. This helps us recommend a 
          mortgage payment that leaves room for your actual lifestyle.
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>Back</button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>Continue</button>
      </div>
    </Card>
  );
}
