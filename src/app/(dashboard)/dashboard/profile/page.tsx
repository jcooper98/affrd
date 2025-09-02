"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [hasData, setHasData] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const intakeData = sessionStorage.getItem("onboardingIntake");
    setHasData(!!intakeData);
  }, []);

  const handleEditProfile = () => {
    // Clear cached analysis when going to edit profile
    sessionStorage.removeItem("cachedAnalysis");
    sessionStorage.removeItem("cachedIntakeHash");
    router.push("/onboarding");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-2xl">👤</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              My Profile
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Manage your financial information and preferences
            </p>
          </div>
        </div>
      </div>

      {hasData ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--accent-soft)" }}
              >
                <span className="text-xl">✏️</span>
              </div>
              <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Update Information
              </h2>
            </div>
            <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
              Made changes to your income, expenses, or life situation? Update your profile to get a fresh analysis.
            </p>
            <button 
              onClick={handleEditProfile}
              className="btn-primary h-[42px] px-6"
            >
              Edit My Profile
            </button>
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--accent-soft)" }}
              >
                <span className="text-xl">🔒</span>
              </div>
              <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Data Privacy
              </h2>
            </div>
            <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
              Your financial information is stored securely and never shared without your explicit consent.
            </p>
            <div className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                <span>End-to-end encryption</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                <span>GDPR compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                <span>No data selling</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card p-8 text-center">
          <div 
            className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-3xl">📝</span>
          </div>
          <h2 className="text-xl font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
            No Profile Data Found
          </h2>
          <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
            Complete the onboarding process first to create your financial profile.
          </p>
          <button 
            onClick={() => router.push("/onboarding")}
            className="btn-primary h-[42px] px-6"
          >
            Start Onboarding
          </button>
        </div>
      )}
    </div>
  );
}
