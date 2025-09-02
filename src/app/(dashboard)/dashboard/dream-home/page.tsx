"use client";

import { useState } from "react";

type SavedHome = {
  id: string;
  url: string;
  price: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  platform: "zillow" | "redfin" | "other";
  notes?: string;
  savedAt: Date;
};

export default function DreamHomePage() {
  const [homeUrl, setHomeUrl] = useState("");
  const [savedHomes, setSavedHomes] = useState<SavedHome[]>([
    {
      id: "1",
      url: "https://www.zillow.com/homedetails/123-Main-St/",
      price: 425000,
      address: "123 Main St, Anytown USA",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1850,
      platform: "zillow",
      notes: "Love the kitchen and backyard!",
      savedAt: new Date("2024-01-15")
    }
  ]);

  const handleAddHome = () => {
    if (!homeUrl.trim()) return;
    
    // Simple mock parsing - in real app would use web scraping
    const newHome: SavedHome = {
      id: Date.now().toString(),
      url: homeUrl,
      price: 450000,
      address: "Sample Property Address",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2000,
      platform: homeUrl.includes("zillow") ? "zillow" : homeUrl.includes("redfin") ? "redfin" : "other",
      savedAt: new Date()
    };

    setSavedHomes([newHome, ...savedHomes]);
    setHomeUrl("");
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "zillow": return "🏠";
      case "redfin": return "🔴";
      default: return "🌐";
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-2xl">🏡</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              Dream Home Tracker
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Save and analyze homes from Zillow, Redfin, and other real estate sites
            </p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">➕</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Add a Home
          </h2>
        </div>
        
        <div className="flex gap-3">
          <input 
            type="url"
            value={homeUrl}
            onChange={(e) => setHomeUrl(e.target.value)}
            placeholder="Paste Zillow, Redfin, or any real estate listing URL..."
            className="input-dark flex-1 h-[42px] px-3 rounded-lg"
          />
          <button 
            onClick={handleAddHome}
            className="btn-primary h-[42px] px-6"
            disabled={!homeUrl.trim()}
          >
            Add Home
          </button>
        </div>
        
        <div className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
          💡 We&apos;ll automatically extract key details like price, bedrooms, and square footage
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">📋</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Saved Homes ({savedHomes.length})
          </h2>
        </div>

        {savedHomes.length === 0 ? (
          <div className="text-center py-8">
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: "var(--surface-muted)" }}
            >
              <span className="text-2xl" style={{ color: "var(--text-secondary)" }}>🏠</span>
            </div>
            <p style={{ color: "var(--text-secondary)" }}>
              No homes saved yet. Add your first dream home above!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {savedHomes.map((home) => (
              <div key={home.id} className="p-4 rounded-lg border" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-muted)" }}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "var(--accent-soft)" }}
                    >
                      <span className="text-lg">{getPlatformIcon(home.platform)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                          {formatPrice(home.price)}
                        </h3>
                        <span className="text-sm px-2 py-1 rounded" style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}>
                          {home.platform}
                        </span>
                      </div>
                      <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
                        {home.address}
                      </p>
                      <div className="flex items-center gap-4 text-sm" style={{ color: "var(--text-muted)" }}>
                        <span>{home.bedrooms} bed</span>
                        <span>{home.bathrooms} bath</span>
                        <span>{home.sqft.toLocaleString()} sqft</span>
                      </div>
                      {home.notes && (
                        <p className="text-sm mt-2 italic" style={{ color: "var(--text-secondary)" }}>
                          &quot;{home.notes}&quot;
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => window.open(home.url, '_blank')}
                      className="px-3 py-1 text-sm rounded"
                      style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                    >
                      View
                    </button>
                    <button 
                      className="px-3 py-1 text-sm rounded"
                      style={{ backgroundColor: "var(--surface)", color: "var(--text-secondary)" }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
