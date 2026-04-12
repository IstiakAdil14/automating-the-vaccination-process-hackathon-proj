"use client";
import { MapPin, Phone, Star, Clock, Users, ChevronRight, Syringe } from "lucide-react";
import { motion } from "framer-motion";
import type { Center } from "@/types/centers";
import AvailabilityBadge from "./AvailabilityBadge";

interface Props {
  center: Center;
  selected: boolean;
  onClick: () => void;
  onBook: () => void;
  index: number;
}

const VACCINE_COLORS: Record<string, string> = {
  Pfizer: "#4f46e5", Moderna: "#10b981", AstraZeneca: "#f59e0b",
  Sinopharm: "#ef4444", Covaxin: "#8b5cf6",
};

export default function CenterCard({ center, selected, onClick, onBook, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      style={{
        background: selected ? "var(--accent-subtle)" : "var(--surface-raised)",
        border: `1.5px solid ${selected ? "var(--accent)" : "var(--border)"}`,
        borderRadius: 16, padding: "14px 16px", cursor: "pointer",
        transition: "all 0.2s", marginBottom: 10,
        boxShadow: selected ? "0 0 0 3px var(--accent-glow)" : "var(--shadow-sm)",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--text-primary)", marginBottom: 2, lineHeight: 1.3 }}>
            {center.name}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text-muted)", fontSize: "0.78rem" }}>
            <MapPin size={11} />
            <span>{center.distance} km away</span>
            <span style={{ margin: "0 2px" }}>·</span>
            <Clock size={11} />
            <span>{center.hours}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
          <AvailabilityBadge slots={center.slotsAvailable} total={center.totalCapacity} size="sm" />
          <div style={{ display: "flex", alignItems: "center", gap: 3, fontSize: "0.75rem", color: "#f59e0b", fontWeight: 600 }}>
            <Star size={11} fill="#f59e0b" />
            {center.rating}
          </div>
        </div>
      </div>

      {/* Vaccines */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
        {center.vaccines.map((v) => (
          <span key={v} style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "2px 8px", borderRadius: 999, fontSize: "0.68rem", fontWeight: 600,
            background: `${VACCINE_COLORS[v] ?? "#6366f1"}18`,
            color: VACCINE_COLORS[v] ?? "#6366f1",
            border: `1px solid ${VACCINE_COLORS[v] ?? "#6366f1"}30`,
          }}>
            <Syringe size={9} />
            {v}
          </span>
        ))}
        {center.familyFriendly && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "2px 8px", borderRadius: 999, fontSize: "0.68rem", fontWeight: 600,
            background: "rgba(16,185,129,0.08)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)",
          }}>
            <Users size={9} /> Family
          </span>
        )}
      </div>

      {/* Next slot + Book */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
          <span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>Next: </span>
          {center.nextAvailableSlot}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onBook(); }}
          disabled={center.slotsAvailable === 0}
          style={{
            display: "flex", alignItems: "center", gap: 4,
            padding: "5px 12px", borderRadius: 999, fontSize: "0.75rem", fontWeight: 700,
            background: center.slotsAvailable === 0 ? "var(--border)" : "var(--accent)",
            color: center.slotsAvailable === 0 ? "var(--text-muted)" : "#fff",
            border: "none", cursor: center.slotsAvailable === 0 ? "not-allowed" : "pointer",
            transition: "all 0.15s",
          }}
        >
          {center.slotsAvailable === 0 ? "Fully Booked" : "Book Now"}
          {center.slotsAvailable > 0 && <ChevronRight size={12} />}
        </button>
      </div>
    </motion.div>
  );
}
