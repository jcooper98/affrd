"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Input, Select, Checkbox } from "./ui";

export default function StepPurchaseIntent() {
  const { data, setData, next, prev } = useOnboarding();
  const intent = data.purchase_intent;

  return (
    <Card title="Purchase Intent & Stage" subtitle="Where are you in the home buying process?">
      <div className="space-y-4">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Understanding where you are in the buying process helps us provide more accurate affordability 
          estimates and connect you with the right lenders when you&apos;re ready to move forward.
        </p>
        
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Checkbox
              label="Are you currently working with a real estate agent?"
              checked={intent.working_with_realtor}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  working_with_realtor: e.currentTarget?.checked || false 
                } 
              }))}
            />

            <Checkbox
              label="Have you started touring homes in person?"
              checked={intent.started_touring_homes}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  started_touring_homes: e.currentTarget?.checked || false 
                } 
              }))}
            />

            <Checkbox
              label="Do you already have a home picked out or under contract?"
              checked={intent.home_picked_or_under_contract}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  home_picked_or_under_contract: e.currentTarget?.checked || false 
                } 
              }))}
            />

            <Checkbox
              label="Have you spoken to any lenders in the last 60 days?"
              checked={intent.spoken_to_lenders_60d}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  spoken_to_lenders_60d: e.currentTarget?.checked || false 
                } 
              }))}
            />
          </div>

          <Input
            label="What is your estimated home price range?"
            placeholder="e.g., $400k - $550k or $650k max"
            value={intent.estimated_home_price_range || ""}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              purchase_intent: { 
                ...d.purchase_intent, 
                estimated_home_price_range: e.target.value 
              } 
            }))}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <Select
              label="What type of property are you looking for?"
              value={intent.property_type}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  property_type: e.target.value as "SINGLE_FAMILY" | "CONDO" | "TOWNHOUSE" | "MULTI_UNIT" | "OTHER" 
                } 
              }))}
            >
              <option value="SINGLE_FAMILY">Single-family home</option>
              <option value="CONDO">Condo</option>
              <option value="TOWNHOUSE">Townhouse</option>
              <option value="MULTI_UNIT">Multi-unit property</option>
              <option value="OTHER">Other</option>
            </Select>

            <Select
              label="When do you plan to buy a home?"
              value={intent.timeline_to_purchase}
              onChange={(e) => setData((d) => ({ 
                ...d, 
                purchase_intent: { 
                  ...d.purchase_intent, 
                  timeline_to_purchase: e.target.value as "WITHIN_30D" | "_1_3M" | "_3_6M" | "_6M_PLUS" 
                } 
              }))}
            >
              <option value="WITHIN_30D">Within 30 days</option>
              <option value="_1_3M">1–3 months</option>
              <option value="_3_6M">3–6 months</option>
              <option value="_6M_PLUS">6+ months</option>
            </Select>
          </div>

          <Checkbox
            label="Is your purchase dependent on selling another home first?"
            checked={intent.dependent_on_selling_current_home}
            onChange={(e) => setData((d) => ({ 
              ...d, 
              purchase_intent: { 
                ...d.purchase_intent, 
                dependent_on_selling_current_home: e.currentTarget?.checked || false 
              } 
            }))}
          />
        </div>

        <div className="pt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          💡 <strong>Why we ask:</strong> This helps us provide more personalized affordability advice and 
          connect you with lenders who specialize in your timeline and property type.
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
