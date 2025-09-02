"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type AnalysisResult = {
  maxHomePrice: string;
  recommendedLoans: string[];
  barriers: string[];
  advice90Days: string[];
  explanation: string;
};

function renderFormattedAnalysis(explanation: string) {
  const sections = explanation.split('\n\n').filter(section => section.trim());
  
  return (
    <div className="space-y-6">
      {sections.map((section, index) => {
        const lines = section.split('\n').filter(line => line.trim());
        
        // Check if this is a section with a bold header
        if (lines[0] && lines[0].includes('**') && lines[0].includes(':**')) {
          const headerMatch = lines[0].match(/\*\*(.*?)\*\*:/);
          const headerText = headerMatch ? headerMatch[1] : lines[0].replace(/\*\*/g, '').replace(':', '');
          const contentLines = lines.slice(1);
          
          return (
            <div key={index} className="space-y-3">
              <div className="flex items-center gap-3">
                <div 
                  className="w-1 h-6 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                  {headerText}
                </h3>
              </div>
              
              <div className="ml-4 space-y-2">
                {contentLines.map((line, lineIndex) => {
                  if (line.trim().startsWith('•')) {
                    return (
                      <div key={lineIndex} className="flex items-start gap-3">
                        <div 
                          className="w-1.5 h-1.5 rounded-full mt-2.5"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {line.trim().substring(1).trim()}
                        </span>
                      </div>
                    );
                  } else if (line.trim().startsWith('-')) {
                    return (
                      <div key={lineIndex} className="flex items-start gap-3">
                        <div 
                          className="w-1.5 h-1.5 rounded-full mt-2.5"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                          {line.trim().substring(1).trim()}
                        </span>
                      </div>
                    );
                  } else if (line.trim()) {
                    return (
                      <p key={lineIndex} className="leading-relaxed ml-4" style={{ color: "var(--text-secondary)" }}>
                        {line.trim()}
                      </p>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          );
        }
        
        // Handle standalone text blocks
        return (
          <div key={index} className="space-y-2">
            {lines.map((line, lineIndex) => {
              if (line.includes('💡')) {
                return (
                  <div key={lineIndex} className="flex items-start gap-3 p-4 rounded-lg" style={{ backgroundColor: "var(--accent-soft)" }}>
                    <span className="text-xl">💡</span>
                    <p className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>
                      {line.replace('💡', '').trim()}
                    </p>
                  </div>
                );
              } else if (line.trim().startsWith('**') && line.trim().endsWith('**')) {
                const headerText = line.replace(/\*\*/g, '').trim();
                return (
                  <h3 key={lineIndex} className="text-lg font-semibold mt-4 mb-2" style={{ color: "var(--text-primary)" }}>
                    {headerText}
                  </h3>
                );
              } else if (line.trim()) {
                return (
                  <p key={lineIndex} className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {line.trim()}
                  </p>
                );
              }
              return null;
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function AnalysisPage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function runAnalysis() {
      try {
        const intakeData = sessionStorage.getItem("onboardingIntake");
        console.log("Looking for onboardingIntake in sessionStorage...");
        console.log("Found data:", !!intakeData);
        
        if (!intakeData) {
          console.log("No intake data in sessionStorage");
          setError("No intake data found. Please complete the onboarding form first.");
          setLoading(false);
          return;
        }

        const intake = JSON.parse(intakeData);
        
        // Check if we have cached analysis results
        const cachedAnalysis = sessionStorage.getItem("cachedAnalysis");
        const cachedIntakeHash = sessionStorage.getItem("cachedIntakeHash");
        
        // Create a hash of the current intake data to compare
        const currentIntakeHash = btoa(JSON.stringify(intake));
        
        // If we have cached results and the intake data hasn't changed, use cache
        if (cachedAnalysis && cachedIntakeHash === currentIntakeHash) {
          console.log("Using cached analysis results");
          const result = JSON.parse(cachedAnalysis);
          setAnalysis(result);
          setLoading(false);
          return;
        }
        
        console.log("Running fresh analysis...");
        console.log("Parsed intake:", intake);
        
        const response = await fetch("/api/ai/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ intake }),
        });

        if (!response.ok) {
          throw new Error(`Analysis failed: ${response.status}`);
        }

        const result = await response.json();
        
        // Cache the results and intake hash
        sessionStorage.setItem("cachedAnalysis", JSON.stringify(result));
        sessionStorage.setItem("cachedIntakeHash", currentIntakeHash);
        
        setAnalysis(result);
      } catch (err) {
        console.error("Analysis error:", err);
        setError("Failed to analyze your information. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    runAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ color: "var(--text-primary)" }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-current mx-auto mb-4"></div>
          <p className="text-lg">Crunching the numbers...</p>
          <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
            Analyzing your financial profile
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="card p-6 text-center">
          <h1 className="text-xl font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
            Analysis Error
          </h1>
          <p className="mb-4" style={{ color: "var(--text-secondary)" }}>{error}</p>
          <button
            onClick={() => router.push("/onboarding")}
            className="btn-primary h-[42px] px-4"
          >
            Return to Onboarding
          </button>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="card p-6 text-center">
          <h1 className="text-xl font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
            No Analysis Available
          </h1>
          <button
            onClick={() => router.push("/onboarding")}
            className="btn-primary h-[42px] px-4"
          >
            Start Onboarding
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          Your Home Affordability Analysis
        </h1>
        <p style={{ color: "var(--text-secondary)" }}>
          Based on your financial profile and current market conditions
        </p>
      </div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
        <div className="card p-6 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--accent-soft)" }}>
              <span className="text-xl">🏠</span>
            </div>
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Maximum Home Price
            </h2>
          </div>
          <div className="text-3xl font-bold mb-2" style={{ color: "var(--accent)" }}>
            {analysis.maxHomePrice}
          </div>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Estimated based on your realistic budget
          </p>
          <div 
            className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full opacity-10"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>

        <div className="card p-6 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--accent-soft)" }}>
              <span className="text-xl">📋</span>
            </div>
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Recommended Loans
            </h2>
          </div>
          <div className="space-y-3">
            {analysis.recommendedLoans.map((loan, index) => (
              <div
                key={index}
                className="px-4 py-3 rounded-lg border flex items-center gap-3"
                style={{ 
                  backgroundColor: "var(--accent-soft)", 
                  borderColor: "var(--border)",
                  color: "var(--text-primary)" 
                }}
              >
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <span className="font-medium">{loan}</span>
              </div>
            ))}
          </div>
          <div 
            className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full opacity-10"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>

        <div className="card p-6 relative overflow-hidden lg:col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--accent-soft)" }}>
              <span className="text-xl">⚡</span>
            </div>
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Quick Summary
            </h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span style={{ color: "var(--text-secondary)" }}>Loan Programs</span>
              <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                {analysis.recommendedLoans.length} options
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span style={{ color: "var(--text-secondary)" }}>Action Items</span>
              <span className="font-medium" style={{ color: "var(--text-primary)" }}>
                {analysis.advice90Days.length} steps
              </span>
            </div>
            {analysis.barriers.length > 0 && (
              <div className="flex justify-between items-center">
                <span style={{ color: "var(--text-secondary)" }}>Potential Issues</span>
                <span className="font-medium text-yellow-400">
                  {analysis.barriers.length} to address
                </span>
              </div>
            )}
          </div>
          <div 
            className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full opacity-10"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>
      </div>

      {analysis.barriers.length > 0 && (
        <div className="card p-6 border-l-4" style={{ borderLeftColor: "#f59e0b" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(245, 158, 11, 0.12)" }}>
              <span className="text-xl">⚠️</span>
            </div>
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Items to Address
            </h2>
          </div>
          <div className="space-y-3">
            {analysis.barriers.map((barrier, index) => (
              <div
                key={index}
                className="px-4 py-3 rounded-lg border-l-2 flex items-start gap-3"
                style={{ 
                  borderLeftColor: "#f59e0b",
                  backgroundColor: "rgba(245, 158, 11, 0.05)",
                  color: "var(--text-secondary)"
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full mt-2.5" style={{ backgroundColor: "#f59e0b" }} />
                <span className="leading-relaxed">{barrier}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "var(--accent-soft)" }}>
            <span className="text-xl">🎯</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Your 90-Day Action Plan
          </h2>
        </div>
        <div className="space-y-4">
          {analysis.advice90Days.map((advice, index) => (
            <div key={index} className="flex items-start gap-4 p-4 rounded-lg" style={{ backgroundColor: "var(--surface-muted)" }}>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                style={{ backgroundColor: "var(--accent)", color: "var(--bg)" }}
              >
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium leading-relaxed" style={{ color: "var(--text-primary)" }}>
                  {advice}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-6" style={{ color: "var(--text-primary)" }}>
          Detailed Analysis
        </h2>
        {renderFormattedAnalysis(analysis.explanation)}
      </div>

      <div className="card p-8 text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: "var(--accent-soft)" }}>
            <span className="text-3xl">🚀</span>
          </div>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
            Ready to Get Pre-Qualified?
          </h2>
          <p className="mb-6 text-base max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Based on your profile, our partner lenders are ready to provide competitive pre-approval offers. 
            Get real rates and terms with no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <button className="btn-primary h-[48px] px-8 text-lg font-semibold">
              Connect with Lenders
            </button>
            <button 
              onClick={() => {
                // Clear cached analysis when going back to update information
                sessionStorage.removeItem("cachedAnalysis");
                sessionStorage.removeItem("cachedIntakeHash");
                router.push("/onboarding");
              }}
              className="btn-ghost h-[48px] px-8 text-lg font-medium border"
              style={{ borderColor: "var(--border)" }}
            >
              Update Information
            </button>
          </div>
          <div className="flex items-center justify-center gap-6 text-sm" style={{ color: "var(--text-muted)" }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span>No obligation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span>Multiple offers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
              <span>2-3 business days</span>
            </div>
          </div>
        </div>
        
        {/* Background decorative elements */}
        <div 
          className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-5"
          style={{ backgroundColor: "var(--accent)" }}
        />
        <div 
          className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-5"
          style={{ backgroundColor: "var(--accent)" }}
        />
      </div>
    </div>
  );
}
