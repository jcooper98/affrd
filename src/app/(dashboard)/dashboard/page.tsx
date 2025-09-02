"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardHome() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to analysis page as the main dashboard
    router.replace("/dashboard/analysis");
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-current mx-auto mb-4" style={{ color: "var(--accent)" }}></div>
        <p style={{ color: "var(--text-secondary)" }}>Redirecting...</p>
      </div>
    </div>
  );
}


