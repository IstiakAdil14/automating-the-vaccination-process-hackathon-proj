"use client";
import { useState } from "react";
import { User, Mail, Phone, MapPin, Shield, Bell, Lock, Camera, CheckCircle, Edit3 } from "lucide-react";

const tabs = ["Personal Info", "Security", "Notifications"];

export default function ProfilePage() {
  const [tab, setTab] = useState("Personal Info");
  const [editing, setEditing] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-up">
        <h1 className="font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Profile</h1>
        <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>Manage your account and preferences</p>
      </div>

      {/* Profile card */}
      <div className="card p-6 flex items-center gap-5 animate-fade-up delay-100">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white" style={{ background: "linear-gradient(135deg, var(--accent), #818cf8)" }}>
            JD
          </div>
          <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "var(--accent)", boxShadow: "0 2px 8px var(--accent-glow)" }}>
            <Camera size={12} color="white" />
          </button>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="font-bold text-xl" style={{ color: "var(--text-primary)" }}>John Doe</h2>
            <div className="pill pill-success text-[10px]"><CheckCircle size={9} /> Verified</div>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>john.doe@example.com · Member since Jan 2024</p>
          <div className="flex gap-3 mt-2">
            <span className="pill pill-accent text-[10px]">Citizen</span>
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>NID: ****-****-1234</span>
          </div>
        </div>
        <button onClick={() => setEditing(!editing)} className="btn-ghost" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
          <Edit3 size={14} /> {editing ? "Cancel" : "Edit"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit animate-fade-up delay-200" style={{ background: "var(--bg-secondary)" }}>
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className="px-4 py-2 rounded-lg text-sm font-medium transition-all" style={tab === t ? { background: "white", color: "var(--accent)", boxShadow: "var(--shadow-sm)" } : { color: "var(--text-muted)" }}>
            {t}
          </button>
        ))}
      </div>

      {/* Personal Info */}
      {tab === "Personal Info" && (
        <div className="card p-6 space-y-5 animate-fade-up delay-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "First Name", value: "John", icon: User },
              { label: "Last Name", value: "Doe", icon: User },
              { label: "Email Address", value: "john.doe@example.com", icon: Mail },
              { label: "Phone Number", value: "+880 1712-345678", icon: Phone },
              { label: "District", value: "Dhaka", icon: MapPin },
              { label: "Blood Group", value: "O+", icon: Shield },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label}>
                <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>{label}</label>
                <div className="relative">
                  <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                  <input
                    type="text"
                    defaultValue={value}
                    disabled={!editing}
                    className="input-field pl-9"
                    style={{ opacity: editing ? 1 : 0.8, cursor: editing ? "text" : "default" }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--text-muted)" }}>Date of Birth</label>
            <input type="date" defaultValue="1990-01-15" disabled={!editing} className="input-field" style={{ opacity: editing ? 1 : 0.8 }} />
          </div>
          {editing && (
            <div className="flex gap-3 pt-2">
              <button onClick={() => setEditing(false)} className="btn-ghost">Cancel</button>
              <button onClick={() => setEditing(false)} className="btn-primary">Save Changes</button>
            </div>
          )}
        </div>
      )}

      {/* Security */}
      {tab === "Security" && (
        <div className="space-y-4 animate-fade-up delay-300">
          <div className="card p-6">
            <h3 className="font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Change Password</h3>
            <div className="space-y-3">
              {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                <div key={label}>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{label}</label>
                  <div className="relative">
                    <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }} />
                    <input type="password" placeholder="••••••••" className="input-field pl-9" />
                  </div>
                </div>
              ))}
              <button className="btn-primary mt-2">Update Password</button>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>Two-Factor Authentication</h3>
                <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>Add an extra layer of security to your account</p>
              </div>
              <div className="w-12 h-6 rounded-full relative cursor-pointer" style={{ background: "var(--accent)" }}>
                <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notifications */}
      {tab === "Notifications" && (
        <div className="card p-6 space-y-4 animate-fade-up delay-300">
          <h3 className="font-semibold" style={{ color: "var(--text-primary)" }}>Notification Preferences</h3>
          {[
            { label: "Appointment Reminders", desc: "Get notified 24h before your appointment", enabled: true },
            { label: "Dose Due Alerts", desc: "Reminders when your next dose is due", enabled: true },
            { label: "Family Updates", desc: "Notifications for family member vaccinations", enabled: true },
            { label: "Health Tips", desc: "Weekly health and vaccination tips", enabled: false },
            { label: "System Updates", desc: "Platform updates and new features", enabled: false },
          ].map(({ label, desc, enabled }) => (
            <div key={label} className="flex items-center justify-between py-3" style={{ borderBottom: "1px solid var(--border)" }}>
              <div>
                <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{label}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
              <div className="w-11 h-6 rounded-full relative cursor-pointer transition-colors" style={{ background: enabled ? "var(--accent)" : "var(--bg-secondary)" }}>
                <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all" style={{ left: enabled ? "calc(100% - 20px)" : "4px" }} />
              </div>
            </div>
          ))}
          <button className="btn-primary mt-2">Save Preferences</button>
        </div>
      )}
    </div>
  );
}
