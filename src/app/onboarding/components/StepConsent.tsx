"use client";

import { useOnboarding } from "../_state/OnboardingContext";
import { Card, Checkbox } from "./ui";
import { try_save_preapproval_intake } from "@/services/firebase/firestore";
import { useState } from "react";

export default function StepConsent() {
  const { data, setData, prev } = useOnboarding();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    if (!data.consent.agree_contacted_by_lenders || !data.consent.certify_info_is_accurate) {
      alert("Please agree to both consent items before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      // Save to Firestore
      await try_save_preapproval_intake(
        data.basic.email,
        data as unknown as Record<string, unknown>
      );

      // Save to sessionStorage for dashboard
      try {
        sessionStorage.setItem("onboardingIntake", JSON.stringify(data));
        
        // Clear any cached analysis since data has changed
        sessionStorage.removeItem("cachedAnalysis");
        sessionStorage.removeItem("cachedIntakeHash");
      } catch {}

      // Redirect to analysis page
      window.location.href = "/dashboard/analysis";
    } catch (error) {
      console.error("Submission failed:", error);
      alert("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Consent & Submission" subtitle="Please review and agree to the following">
      <div className="space-y-4">
        <Checkbox 
          label="I agree to be contacted by participating lenders and receive personalized mortgage offers based on my financial profile." 
          checked={data.consent.agree_contacted_by_lenders} 
          onChange={(e) => setData((d) => ({ 
            ...d, 
            consent: { 
              ...d.consent, 
              agree_contacted_by_lenders: e.currentTarget?.checked || false 
            } 
          }))} 
        />
        
        <Checkbox 
          label="I certify that all information provided is accurate to the best of my knowledge." 
          checked={data.consent.certify_info_is_accurate} 
          onChange={(e) => setData((d) => ({ 
            ...d, 
            consent: { 
              ...d.consent, 
              certify_info_is_accurate: e.currentTarget?.checked || false 
            } 
          }))} 
        />
      </div>

      <div className="text-xs p-4 rounded" style={{ backgroundColor: "var(--surface-muted)", color: "var(--text-muted)" }}>
        <strong>What happens next:</strong>
        <ul className="mt-2 space-y-1">
          <li>• You&apos;ll immediately receive your personalized affordability analysis</li>
          <li>• We&apos;ll analyze your financial profile and documents</li>
          <li>• Our partner lenders will review your information for pre-approval offers</li>
          <li>• You may receive competitive mortgage offers tailored to your situation</li>
          <li>• You&apos;re under no obligation to work with any lender we recommend</li>
        </ul>
      </div>

      <div className="flex justify-between">
        <button className="btn-ghost h-[42px] px-4" onClick={prev} disabled={submitting}>
          Back
        </button>
        <button 
          className="btn-primary h-[42px] px-4" 
          onClick={handleSubmit} 
          disabled={submitting || !data.consent.agree_contacted_by_lenders || !data.consent.certify_info_is_accurate}
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </Card>
  );
}
