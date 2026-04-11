"use client";
import { useState } from "react";
import { QrCode, Download, Share2, Shield, CheckCircle, Calendar, MapPin, Syringe } from "lucide-react";

const vaccines = [
  { name: "COVID-19 (Pfizer-BioNTech)", dose: "Dose 1", date: "Mar 10, 2022", center: "Dhaka Medical Center", batch: "EW0553" },
  { name: "COVID-19 (Pfizer-BioNTech)", dose: "Dose 2", date: "Apr 2, 2022", center: "Dhaka Medical Center", batch: "EW0554" },
  { name: "COVID-19 Booster", dose: "Dose 3", date: "Jan 15, 2025", center: "Square Hospital", batch: "FX1122" },
  { name: "Influenza", dose: "Annual", date: "Oct 10, 2024", center: "BIRDEM Hospital", batch: "GY2233" },
  { name: "Hepatitis B", dose: "Dose 1", date: "Jul 3, 2024", center: "BIRDEM Hospital", batch: "HZ3344" },
  { name: "Hepatitis B", dose: "Dose 2", date: "Aug 5, 2024", center: "BIRDEM Hospital", batch: "HZ3345" },
];

export default function VaccineCardPage() {
  const [activeTab, setActiveTab] = useState<"card" | "history">("card");

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-up">
        <div>
          <h1 className="font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Vaccine Passport</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>Your digital vaccination certificate</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost" style={{ padding: "9px 16px", fontSize: "0.85rem" }}>
            <Share2 size={14} /> Share
          </button>
          <button className="btn-primary" style={{ padding: "9px 16px", fontSize: "0.85rem" }}>
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit animate-fade-up delay-100" style={{ background: "var(--bg-secondary)" }}>
        {(["card", "history"] as const).map((t) => (
          <button key={t} onClick={() => setActiveTab(t)} className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all" style={activeTab === t ? { background: "white", color: "var(--accent)", boxShadow: "var(--shadow-sm)" } : { color: "var(--text-muted)" }}>
            {t === "card" ? "Digital Card" : "Full History"}
          </button>
        ))}
      </div>

      {activeTab === "card" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-up delay-200">
          {/* Passport card */}
          <div className="gradient-border rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-glow)" }}>
            <div className="p-6" style={{ background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 60%, #818cf8 100%)" }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-white/60 text-xs font-medium uppercase tracking-wider">Vaccination Passport</p>
                  <p className="text-white font-bold text-lg mt-0.5">VaxCare</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Shield size={20} color="white" />
                </div>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold text-white">JD</div>
                <div>
                  <p className="text-white font-bold text-lg">John Doe</p>
                  <p className="text-white/70 text-sm">NID: ****-****-1234</p>
                  <p className="text-white/70 text-xs">DOB: Jan 15, 1990</p>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/15">
                <CheckCircle size={14} color="#86efac" />
                <span className="text-white text-sm font-medium">Fully Vaccinated</span>
                <span className="ml-auto text-white/60 text-xs">6 doses recorded</span>
              </div>
            </div>

            <div className="p-6 bg-white">
              {/* QR Code placeholder */}
              <div className="flex items-center justify-center mb-4">
                <div className="w-40 h-40 rounded-xl flex items-center justify-center" style={{ background: "var(--bg-secondary)", border: "2px dashed var(--border-strong)" }}>
                  <div className="text-center">
                    <QrCode size={48} color="var(--accent)" className="mx-auto mb-2" />
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Scan to verify</p>
                  </div>
                </div>
              </div>
              <p className="text-center text-xs font-mono" style={{ color: "var(--text-muted)" }}>VAXCARE-JD-2025-A7F3K9</p>
              <p className="text-center text-xs mt-1" style={{ color: "var(--text-muted)" }}>Valid · Issued Apr 2025</p>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="card p-5">
              <h3 className="font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Vaccination Summary</h3>
              <div className="space-y-3">
                {[
                  { label: "COVID-19", doses: "3/3", complete: true },
                  { label: "Influenza", doses: "1/1", complete: true },
                  { label: "Hepatitis B", doses: "2/3", complete: false },
                  { label: "Typhoid", doses: "0/1", complete: false },
                ].map(({ label, doses, complete }) => (
                  <div key={label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: complete ? "var(--success-subtle)" : "var(--bg-secondary)" }}>
                        {complete ? <CheckCircle size={12} color="var(--success)" /> : <Syringe size={12} color="var(--text-muted)" />}
                      </div>
                      <span className="text-sm" style={{ color: "var(--text-primary)" }}>{label}</span>
                    </div>
                    <span className="text-xs font-medium" style={{ color: complete ? "var(--success)" : "var(--text-muted)" }}>{doses} doses</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <h3 className="font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Certificate Details</h3>
              {[
                { label: "Issued by", value: "Ministry of Health, Bangladesh" },
                { label: "Issue Date", value: "April 2025" },
                { label: "Valid Until", value: "April 2026" },
                { label: "Certificate ID", value: "VAXCARE-JD-2025-A7F3K9" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2" style={{ borderBottom: "1px solid var(--border)" }}>
                  <span className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</span>
                  <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="card overflow-hidden animate-fade-up delay-200">
          <div className="px-6 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
            <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>Complete Vaccination History</h2>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {vaccines.map(({ name, dose, date, center, batch }, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-4 hover:bg-[var(--accent-subtle)] transition-colors">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--success-subtle)" }}>
                  <CheckCircle size={18} color="var(--success)" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm" style={{ color: "var(--text-primary)" }}>{name}</p>
                  <div className="flex gap-3 mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                    <span className="flex items-center gap-1"><Calendar size={10} />{date}</span>
                    <span className="flex items-center gap-1"><MapPin size={10} />{center}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="pill pill-accent text-[10px]">{dose}</span>
                  <p className="text-[10px] mt-1 font-mono" style={{ color: "var(--text-muted)" }}>Batch: {batch}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
