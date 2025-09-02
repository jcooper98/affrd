"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    marketUpdates: true,
    rateAlerts: true
  });

  const [preferences, setPreferences] = useState({
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    theme: "dark"
  });

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-2xl">⚙️</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              Settings
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Manage your account preferences and notifications
            </p>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">🔔</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Notifications
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>Email Notifications</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Receive analysis updates and pre-approval offers</p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.email}
                onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-checked:bg-green-500 peer-focus:outline-none bg-gray-600 transition-colors">
                <div className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>SMS Notifications</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Get text alerts for time-sensitive updates</p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.sms}
                onChange={(e) => setNotifications({...notifications, sms: e.target.checked})}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-checked:bg-green-500 peer-focus:outline-none bg-gray-600 transition-colors">
                <div className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>Market Updates</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Weekly digest of market trends and rates</p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.marketUpdates}
                onChange={(e) => setNotifications({...notifications, marketUpdates: e.target.checked})}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-checked:bg-green-500 peer-focus:outline-none bg-gray-600 transition-colors">
                <div className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
              </div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>Rate Alerts</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Notify when mortgage rates drop significantly</p>
            </div>
            <label className="relative inline-flex cursor-pointer">
              <input 
                type="checkbox" 
                checked={notifications.rateAlerts}
                onChange={(e) => setNotifications({...notifications, rateAlerts: e.target.checked})}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-checked:bg-green-500 peer-focus:outline-none bg-gray-600 transition-colors">
                <div className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5 translate-y-0.5 peer-checked:translate-x-5"></div>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">🎨</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Preferences
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
              Currency
            </label>
            <select 
              value={preferences.currency}
              onChange={(e) => setPreferences({...preferences, currency: e.target.value})}
              className="input-dark w-full h-[42px] px-3 rounded-lg"
            >
              <option value="USD">USD ($)</option>
              <option value="CAD">CAD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
              Date Format
            </label>
            <select 
              value={preferences.dateFormat}
              onChange={(e) => setPreferences({...preferences, dateFormat: e.target.value})}
              className="input-dark w-full h-[42px] px-3 rounded-lg"
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "var(--accent-soft)" }}
          >
            <span className="text-xl">🗑️</span>
          </div>
          <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
            Data Management
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: "var(--surface-muted)" }}>
            <div>
              <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>Export Data</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Download your profile and analysis data</p>
            </div>
            <button className="btn-ghost h-[36px] px-4 text-sm">
              Export
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border" style={{ borderColor: "#dc2626", backgroundColor: "rgba(220, 38, 38, 0.05)" }}>
            <div>
              <h3 className="font-medium text-red-400">Delete Account</h3>
              <p className="text-sm text-red-300">Permanently delete your account and all data</p>
            </div>
            <button className="px-4 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700">
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-primary h-[42px] px-6">
          Save Changes
        </button>
      </div>
    </div>
  );
}
