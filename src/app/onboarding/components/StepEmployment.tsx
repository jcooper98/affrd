"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import type { PreapprovalIntake } from "@/models/onboarding";
import { Card, Input, Select, Checkbox, Currency } from "./ui";


export default function StepEmployment() {
  const { data, setData, next, prev } = useOnboarding();
  const e = data.employment;

  return (
    <Card title="Employment & Income" subtitle="Income details for underwriting">
      <Select 
        label="Employment Status" 
        value={e.employment_status} 
        onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, employment_status: ev.target.value as PreapprovalIntake["employment"]["employment_status"] } }))}
      >
        <option value="EMPLOYED">Employed</option>
        <option value="SELF_EMPLOYED">Self-employed</option>
        <option value="RETIRED">Retired</option>
        <option value="UNEMPLOYED">Unemployed</option>
        <option value="OTHER">Other</option>
      </Select>
      <div className="grid md:grid-cols-2 gap-3">
        <Input 
          label="Job Title" 
          value={e.job_title ?? ""} 
          onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, job_title: ev.target.value } }))} 
        />
        <Input 
          label="Employer Name" 
          value={e.employer_name ?? ""} 
          onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, employer_name: ev.target.value } }))} 
        />
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <Currency 
          label="Monthly Gross Income" 
          value={String(e.monthly_gross_income ?? 0)} 
          onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, monthly_gross_income: Number(ev.target.value) } }))} 
        />
        <Currency 
          label="Monthly Net Income (Take-home)" 
          value={String(e.monthly_net_income ?? 0)} 
          onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, monthly_net_income: Number(ev.target.value) } }))} 
        />
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <Input 
          label="Years at Current Job" 
          type="number" 
          value={String(e.years_at_current_job ?? 0)} 
          onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, years_at_current_job: Number(ev.target.value) } }))} 
        />
        <div className="flex items-end">
          <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
            💡 Net income helps us understand your real spending power after taxes
          </div>
        </div>
      </div>
      <Checkbox 
        label="Other Income Sources?" 
        checked={e.has_other_income} 
        onChange={(ev) => setData((d) => ({ ...d, employment: { ...d.employment, has_other_income: ev.currentTarget?.checked || false } }))} 
      />
      {e.has_other_income && (
        <div className="grid gap-2">
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>Add other income sources</div>
          {(e.other_incomes ?? [{ type: "", monthly_amount: 0 }]).map((income, idx) => (
            <div key={idx} className="grid md:grid-cols-2 gap-2">
              <Input 
                label="Income Type" 
                placeholder="Rental, Investment, etc." 
                value={income.type} 
                onChange={(ev) => {
                  const newIncomes = [...(e.other_incomes ?? [])];
                  newIncomes[idx] = { ...newIncomes[idx], type: ev.target.value };
                  setData((d) => ({ ...d, employment: { ...d.employment, other_incomes: newIncomes } }));
                }} 
              />
              <Currency 
                label="Monthly Amount" 
                value={String(income.monthly_amount)} 
                onChange={(ev) => {
                  const newIncomes = [...(e.other_incomes ?? [])];
                  newIncomes[idx] = { ...newIncomes[idx], monthly_amount: Number(ev.target.value) };
                  setData((d) => ({ ...d, employment: { ...d.employment, other_incomes: newIncomes } }));
                }} 
              />
            </div>
          ))}
          <button 
            type="button" 
            className="btn-ghost h-[42px] px-3" 
            onClick={() => {
              const newIncomes = [...(e.other_incomes ?? []), { type: "", monthly_amount: 0 }];
              setData((d) => ({ ...d, employment: { ...d.employment, other_incomes: newIncomes } }));
            }}
          >
            + Add Income Source
          </button>
        </div>
      )}
      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>Back</button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>Continue</button>
      </div>
    </Card>
  );
}
