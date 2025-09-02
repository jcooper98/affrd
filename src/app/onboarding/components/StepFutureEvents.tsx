"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Input, Checkbox } from "./ui";

export default function StepFutureEvents() {
  const { data, setData, next, prev } = useOnboarding();
  const events = data.future_events;

  return (
    <Card title="Future Life Events" subtitle="Plan for upcoming changes that could affect your finances">
      <div className="space-y-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Most calculators fail by not considering big life changes. Let&apos;s factor these in so your 
          mortgage payment stays comfortable even as life evolves.
        </p>
        
        <div className="space-y-4">
          <Input
            label="Any planned major expenses in the next 2–5 years?"
            placeholder="e.g., Wedding ($25k), Kids' tuition ($15k/year), Home renovations ($40k)"
            value={events.planned_major_expenses_2_5y || ""}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                planned_major_expenses_2_5y: e.target.value 
              } 
            }))}
          />

          <Checkbox
            label="Do you expect a child or dependent in the near future?"
            checked={events.expecting_child_dependent}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                expecting_child_dependent: e.currentTarget?.checked || false 
              } 
            }))}
          />

          <Checkbox
            label="Do you anticipate a job change, relocation, or reduced hours?"
            checked={events.anticipate_job_change_relocation}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              future_events: { 
                ...d.future_events, 
                anticipate_job_change_relocation: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>

        <div className="pt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          💡 <strong>Why we ask:</strong> A mortgage that&apos;s comfortable today might be stressful if you have 
          a baby, change careers, or face major expenses. We&apos;ll factor these into your affordability calculation.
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
