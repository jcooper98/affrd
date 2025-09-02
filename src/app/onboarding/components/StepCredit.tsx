"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import type { PreapprovalIntake } from "@/models/onboarding";
import { Card, Select, Checkbox } from "./ui";

export default function StepCredit() {
  const { data, setData, next, prev } = useOnboarding();
  const c = data.credit;
  
  return (
    <Card title="Credit Profile" subtitle="This helps align products to your situation">
      <Select 
        label="Estimated Credit Score Range" 
        value={c.estimated_credit_score_range} 
        onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, estimated_credit_score_range: e.target.value as PreapprovalIntake["credit"]["estimated_credit_score_range"] } }))}
      >
        <option value="BELOW_580">Below 580</option>
        <option value="_580_619">580–619</option>
        <option value="_620_679">620–679</option>
        <option value="_680_739">680–739</option>
        <option value="_740_PLUS">740+</option>
      </Select>
      <Checkbox 
        label="Any bankruptcies or foreclosures in past 7 years?" 
        checked={c.had_bankruptcy_or_foreclosure_7y} 
        onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, had_bankruptcy_or_foreclosure_7y: e.currentTarget?.checked || false } }))} 
      />
      <Checkbox 
        label="Any major debts in collections?" 
        checked={c.has_major_debts_in_collections} 
        onChange={(e) => setData((d) => ({ ...d, credit: { ...d.credit, has_major_debts_in_collections: e.currentTarget?.checked || false } }))} 
      />
      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>Back</button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>Continue</button>
      </div>
    </Card>
  );
}
