"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import type { PreapprovalIntake } from "@/models/onboarding";
import { Card, Input, Select, Checkbox } from "./ui";

export default function StepBasic() {
  const { data, setData, next } = useOnboarding();
  const b = data.basic;

  return (
    <Card title="Basic Info" subtitle="Tell us about yourself">
      <Input 
        label="Full Legal Name" 
        value={b.full_legal_name} 
        onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, full_legal_name: e.target.value } }))} 
      />
      <div className="grid md:grid-cols-2 gap-3">
        <Input 
          label="Email Address" 
          type="email" 
          value={b.email} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, email: e.target.value } }))} 
        />
        <Input 
          label="Mobile Number" 
          value={b.mobile_number} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, mobile_number: e.target.value } }))} 
        />
      </div>
      <Input 
        label="Street Address" 
        value={b.current_address_street} 
        onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_street: e.target.value } }))} 
      />
      <div className="grid md:grid-cols-3 gap-3">
        <Input 
          label="City" 
          value={b.current_address_city} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_city: e.target.value } }))} 
        />
        <Input 
          label="State" 
          value={b.current_address_state} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_state: e.target.value } }))} 
        />
        <Input 
          label="Zip Code" 
          value={b.current_address_zip} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, current_address_zip: e.target.value } }))} 
        />
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        <Input 
          label="Date of Birth" 
          type="date" 
          value={b.date_of_birth} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, date_of_birth: e.target.value } }))} 
        />
        <Select 
          label="Citizenship Status" 
          value={b.citizenship_status} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, citizenship_status: e.target.value as PreapprovalIntake["basic"]["citizenship_status"] } }))}
        >
          <option value="US_CITIZEN">U.S. Citizen</option>
          <option value="PERMANENT_RESIDENT">Permanent Resident</option>
          <option value="VISA_HOLDER">Visa Holder</option>
          <option value="OTHER">Other</option>
        </Select>
        <Select 
          label="Marital Status" 
          value={b.marital_status} 
          onChange={(e) => setData((d) => ({ ...d, basic: { ...d.basic, marital_status: e.target.value as PreapprovalIntake["basic"]["marital_status"] } }))}
        >
          <option value="SINGLE">Single</option>
          <option value="MARRIED">Married</option>
          <option value="DIVORCED">Divorced</option>
          <option value="WIDOWED">Widowed</option>
        </Select>
      </div>
      <Checkbox 
        label="Applying with a co-borrower?" 
        checked={b.has_coborrower} 
        onChange={(e) => {
          console.log('Checkbox clicked:', e.currentTarget?.checked);
          setData((d) => ({ ...d, basic: { ...d.basic, has_coborrower: e.currentTarget?.checked || false } }));
        }} 
      />
      <div className="flex justify-end">
        <button className="btn-primary h-[42px] px-4" onClick={next}>
          Continue
        </button>
      </div>
    </Card>
  );
}
