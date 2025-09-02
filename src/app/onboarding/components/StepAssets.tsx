"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Currency, Checkbox, Input } from "./ui";

export default function StepAssets() {
  const { data, setData, next, prev } = useOnboarding();
  const a = data.assets;

  const fundingOptions = [
    { value: "CHECKING_SAVINGS", label: "Checking/Savings" },
    { value: "INVESTMENT_ACCOUNT", label: "Investment Account" },
    { value: "RETIREMENT_ACCOUNT", label: "Retirement Account" },
    { value: "GIFT", label: "Gift from family/friend" },
    { value: "NOT_YET_SAVED", label: "Not yet saved" },
  ];

  return (
    <Card title="Assets & Down Payment" subtitle="Available funds and assets">
      <Currency 
        label="Current Down Payment Savings (in $)" 
        value={String(a.current_down_payment_savings)} 
        onChange={(e) => setData((data) => ({ ...data, assets: { ...data.assets, current_down_payment_savings: Number(e.target.value) } }))} 
      />
      
      <div className="grid gap-2">
        <div className="text-sm" style={{ color: "var(--text-secondary)" }}>Where are these funds located? (Check all that apply)</div>
        {fundingOptions.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={a.funds_location.includes(option.value as typeof a.funds_location[number])}
            onChange={(e) => {
              const isChecked = e.currentTarget?.checked || false;
              const currentLocations = a.funds_location;
              let newLocations;
              
              if (isChecked) {
                newLocations = [...currentLocations, option.value];
              } else {
                newLocations = currentLocations.filter(loc => loc !== option.value);
              }
              
              setData((data) => ({ 
                ...data, 
                assets: { 
                  ...data.assets, 
                  funds_location: newLocations as typeof a.funds_location 
                } 
              }));
            }}
          />
        ))}
      </div>

      <Input 
        label="Other Assets (stocks, bonds, crypto, real estate, etc.)" 
        value={a.other_assets ?? ""} 
        onChange={(e) => setData((data) => ({ ...data, assets: { ...data.assets, other_assets: e.target.value } }))} 
        placeholder="Describe any other significant assets..."
      />

      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev}>Back</button>
        <button className="btn-primary h-[42px] px-4" onClick={next}>Continue</button>
      </div>
    </Card>
  );
}
