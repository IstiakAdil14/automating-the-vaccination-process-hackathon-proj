"use client";
// Phase 2: replace these imports with → const data = await fetch("/api/home")
import { homeStats, upcomingAppointment, reminders, events, familyMembers } from "@/lib/mock-data";

import { Syringe, Calendar, Users, TrendingUp } from "lucide-react";

import Header           from "@/components/home/Header";
import OverviewCard     from "@/components/home/OverviewCard";
import VaccinationStatus from "@/components/home/VaccinationStatus";
import AppointmentCard  from "@/components/home/AppointmentCard";
import QuickActions     from "@/components/home/QuickActions";
import RemindersFeed    from "@/components/home/RemindersFeed";
import EventCards       from "@/components/home/EventCards";
import FamilySummary    from "@/components/home/FamilySummary";
import ChatbotWidget    from "@/components/home/ChatbotWidget";
import OfflineBanner    from "@/components/home/OfflineBanner";

const OVERVIEW_CARDS = [
  {
    label: "Vaccines Received",
    value: String(homeStats.vaccinesReceived),
    sub: `of ${homeStats.vaccinesScheduled} scheduled`,
    icon: Syringe,
    color: "#4f46e5",
    bg: "var(--accent-subtle)",
  },
  {
    label: "Next Appointment",
    value: homeStats.nextAppointmentDate,
    sub: homeStats.nextAppointmentTime,
    icon: Calendar,
    color: "#10b981",
    bg: "rgba(16,185,129,0.08)",
  },
  {
    label: "Family Members",
    value: String(homeStats.familyMembersCount),
    sub: "All tracked",
    icon: Users,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    label: "Overall Progress",
    value: `${homeStats.overallProgress}%`,
    sub: homeStats.overallProgress >= 80 ? "Well protected" : "In progress",
    icon: TrendingUp,
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.08)",
  },
];

export default function HomePage() {
  const unreadCount = reminders.filter((r: { read: boolean }) => !r.read).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* Offline banner — sits at top */}
      <OfflineBanner />

      {/* 1. Header */}
      <Header unreadCount={unreadCount} />

      {/* 2. Overview stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {OVERVIEW_CARDS.map((card, i) => (
          <OverviewCard key={card.label} {...card} delay={i * 0.08} />
        ))}
      </div>

      {/* 3. Vaccination Status + Appointment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VaccinationStatus stats={homeStats} />
        <AppointmentCard appointment={upcomingAppointment} />
      </div>

      {/* 4. Quick Actions */}
      <QuickActions />

      {/* 5. Reminders + Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RemindersFeed reminders={reminders} />
        <EventCards events={events} />
      </div>

      {/* 6. Family Summary */}
      <FamilySummary members={familyMembers} />

      {/* 7. Chatbot (floating) */}
      <ChatbotWidget />

    </div>
  );
}
