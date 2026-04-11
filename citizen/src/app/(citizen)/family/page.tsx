"use client";
import { useState } from "react";
import { Users, Plus, CheckCircle, Clock, Syringe, X, User, Calendar, ChevronRight } from "lucide-react";

const members = [
  { id: 1, name: "Sarah Doe", relation: "Spouse", age: 32, avatar: "SD", vaccinated: 4, total: 4, nextDue: null, status: "complete" },
  { id: 2, name: "Emma Doe", relation: "Daughter", age: 8, avatar: "ED", vaccinated: 6, total: 8, nextDue: "May 15, 2025", status: "partial" },
  { id: 3, name: "Liam Doe", relation: "Son", age: 5, avatar: "LD", vaccinated: 5, total: 8, nextDue: "Apr 30, 2025", status: "partial" },
  { id: 4, name: "Robert Doe", relation: "Father", age: 65, avatar: "RD", vaccinated: 3, total: 3, nextDue: null, status: "complete" },
];

const avatarColors = ["#4f46e5", "#10b981", "#f59e0b", "#8b5cf6"];

export default function FamilyPage() {
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fade-up">
        <div>
          <h1 className="font-bold text-2xl" style={{ color: "var(--text-primary)" }}>Family</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>Manage vaccination records for your family</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary" style={{ padding: "10px 18px" }}>
          <Plus size={15} /> Add Member
        </button>
      </div>

      {/* Summary bar */}
      <div className="card p-5 flex flex-wrap gap-6 animate-fade-up delay-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--accent-subtle)" }}>
            <Users size={18} color="var(--accent)" />
          </div>
          <div>
            <p className="font-bold text-xl" style={{ color: "var(--text-primary)" }}>4</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Family Members</p>
          </div>
        </div>
        <div className="w-px" style={{ background: "var(--border)" }} />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--success-subtle)" }}>
            <CheckCircle size={18} color="var(--success)" />
          </div>
          <div>
            <p className="font-bold text-xl" style={{ color: "var(--text-primary)" }}>2</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Fully Vaccinated</p>
          </div>
        </div>
        <div className="w-px" style={{ background: "var(--border)" }} />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(245,158,11,0.08)" }}>
            <Clock size={18} color="#f59e0b" />
          </div>
          <div>
            <p className="font-bold text-xl" style={{ color: "var(--text-primary)" }}>2</p>
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Doses Pending</p>
          </div>
        </div>
      </div>

      {/* Members grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {members.map(({ id, name, relation, age, avatar, vaccinated, total, nextDue, status }, i) => (
          <div
            key={id}
            className="card p-5 cursor-pointer animate-fade-up"
            style={{ animationDelay: `${i * 0.08}s`, border: selected === id ? "1.5px solid var(--accent)" : undefined }}
            onClick={() => setSelected(selected === id ? null : id)}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold text-white flex-shrink-0" style={{ background: avatarColors[i % 4] }}>
                {avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{name}</p>
                  <span className="pill pill-accent text-[10px] px-2 py-0.5">{relation}</span>
                </div>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Age {age}</p>
              </div>
              <div className={`pill text-[10px] px-2 py-1 ${status === "complete" ? "pill-success" : ""}`} style={status !== "complete" ? { background: "rgba(245,158,11,0.08)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.2)" } : {}}>
                {status === "complete" ? <><CheckCircle size={9} /> Complete</> : <><Clock size={9} /> Partial</>}
              </div>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1.5" style={{ color: "var(--text-muted)" }}>
                <span>Vaccination Progress</span>
                <span style={{ color: "var(--accent)", fontWeight: 600 }}>{vaccinated}/{total} doses</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-secondary)" }}>
                <div className="h-full rounded-full" style={{ width: `${(vaccinated / total) * 100}%`, background: status === "complete" ? "var(--success)" : "linear-gradient(90deg, var(--accent), #818cf8)" }} />
              </div>
            </div>

            {nextDue && (
              <div className="flex items-center gap-2 text-xs px-3 py-2 rounded-lg" style={{ background: "rgba(245,158,11,0.06)", color: "#f59e0b" }}>
                <Calendar size={11} />
                Next dose due: <strong>{nextDue}</strong>
              </div>
            )}

            {selected === id && (
              <div className="mt-4 pt-4 flex gap-2" style={{ borderTop: "1px solid var(--border)" }}>
                <button className="btn-primary flex-1 justify-center" style={{ padding: "8px", fontSize: "0.8rem" }}>
                  <Calendar size={13} /> Book Appointment
                </button>
                <button className="btn-ghost flex-1 justify-center" style={{ padding: "8px", fontSize: "0.8rem" }}>
                  <Syringe size={13} /> View Records
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add member modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(10,14,26,0.4)", backdropFilter: "blur(8px)" }}>
          <div className="glass-strong rounded-2xl p-6 w-full max-w-md animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>Add Family Member</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg" style={{ color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>First Name</label>
                  <input type="text" placeholder="First name" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Last Name</label>
                  <input type="text" placeholder="Last name" className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Relationship</label>
                <select className="input-field">
                  <option>Select relationship</option>
                  {["Spouse","Child","Parent","Sibling","Other"].map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Date of Birth</label>
                  <input type="date" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>NID / Birth Cert.</label>
                  <input type="text" placeholder="ID number" className="input-field" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="btn-ghost flex-1 justify-center">Cancel</button>
                <button className="btn-primary flex-1 justify-center">Add Member <ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
