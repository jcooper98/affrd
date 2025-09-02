"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Checkbox } from "./ui";

export default function StepLifestyle() {
  const { data, setData, next, prev } = useOnboarding();
  const lifestyle = data.lifestyle;

  return (
    <Card title="Lifestyle Priorities" subtitle="Help us understand what 'affordable' means to you">
      <div className="space-y-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Most calculators only look at income vs. debt ratios. We want to understand your lifestyle 
          to give you a more realistic picture of what you can truly afford.
        </p>
        
        <div className="space-y-4">
          <Checkbox
            label="Do you want to travel regularly? (vacations, weekend trips, visiting family)"
            checked={lifestyle.travel_regularly}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                travel_regularly: e.currentTarget?.checked || false 
              } 
            }))}
          />

          <Checkbox
            label="Do you plan to keep dining out / entertainment spending the same after buying?"
            checked={lifestyle.maintain_dining_entertainment}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                maintain_dining_entertainment: e.currentTarget?.checked || false 
              } 
            }))}
          />

          <Checkbox
            label="Are you willing to cut back on discretionary spending for a larger mortgage?"
            checked={lifestyle.willing_to_cut_discretionary}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              lifestyle: { 
                ...d.lifestyle, 
                willing_to_cut_discretionary: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>

        <div className="pt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          💡 <strong>Why we ask:</strong> Banks focus on debt ratios, but real affordability depends on your lifestyle. 
          If you love to travel and dine out, a lower mortgage payment might be better for your happiness.
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button onClick={prev} className="btn-ghost h-[42px] px-6">
          Back
        </button>
        <button onClick={next} className="btn-primary h-[42px] px-6">
          Continue
        </button>
      </div>
    </Card>
  );
}
