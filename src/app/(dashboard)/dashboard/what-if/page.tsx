"use client";

import { useState } from "react";

export default function WhatIfPage() {
  const [scenarios] = useState([
    {
      id: 1,
      title: "Higher Down Payment",
      description: "What if I save an extra $20,000 for down payment?",
      icon: "💰",
      impact: "+$50,000 home price range"
    },
    {
      id: 2,
      title: "Debt Payoff",
      description: "What if I pay off my credit cards first?",
      icon: "💳",
      impact: "+$30,000 home price range"
    },
    {
      id: 3,
      title: "Income Increase",
      description: "What if I get a $10,000 raise?",
      icon: "📈",
      impact: "+$75,000 home price range"
    },
    {
      id: 4,
      title: "Co-Borrower",
      description: "What if I apply with my spouse?",
      icon: "👥",
      impact: "+$120,000 home price range"
    }
  ]);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-2xl">🤔</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              What If? Scenarios
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Explore how different financial changes could impact your home buying power
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="card p-6 cursor-pointer transition-all hover:scale-[1.02]">
            <div className="flex items-start gap-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: "var(--accent-soft)" }}
              >
                <span className="text-xl">{scenario.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
                  {scenario.title}
                </h3>
                <p className="mb-3" style={{ color: "var(--text-secondary)" }}>
                  {scenario.description}
                </p>
                <div 
                  className="px-3 py-1 rounded-full text-sm font-medium inline-block"
                  style={{ 
                    backgroundColor: "var(--accent-soft)", 
                    color: "var(--accent)" 
                  }}
                >
                  {scenario.impact}
                </div>
              </div>
              <div 
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--surface-muted)" }}
              >
                <span style={{ color: "var(--text-secondary)" }}>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">🎯</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Custom Scenario Builder
          </h2>
        </div>
        <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
          Create your own &quot;what if&quot; scenario by adjusting your financial parameters.
        </p>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              Monthly Income Change
            </label>
            <input 
              type="number" 
              placeholder="e.g. +500"
              className="input-dark w-full h-[42px] px-3 rounded-lg"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              Additional Down Payment
            </label>
            <input 
              type="number" 
              placeholder="e.g. 15000"
              className="input-dark w-full h-[42px] px-3 rounded-lg"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              Debt Reduction
            </label>
            <input 
              type="number" 
              placeholder="e.g. 5000"
              className="input-dark w-full h-[42px] px-3 rounded-lg"
            />
          </div>
        </div>

        <button className="btn-primary h-[42px] px-6">
          Calculate Impact
        </button>
      </div>
    </div>
  );
}
