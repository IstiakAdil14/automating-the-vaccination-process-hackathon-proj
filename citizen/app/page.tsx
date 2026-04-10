import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CreditCard, UserPlus, AlertTriangle, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AppointmentCard } from "@/components/shared/AppointmentCard";
import { FamilyCard } from "@/components/shared/FamilyCard";
import { Appointment, FamilyMember, Notification } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your vaccination dashboard — upcoming appointments, family status, and vaccine card.",
};

// Mock data — replace with real API calls via server actions
const mockAppointments: Appointment[] = [
  {
    id: "1",
    userId: "u1",
    centerId: "c1",
    centerName: "Chattogram Central Health Center",
    vaccineType: "Covaxin",
    date: "2026-05-12",
    time: "10:30",
    status: "upcoming",
    qrCode: "VX-2026-U1-001",
  },
];

const mockFamily: FamilyMember[] = [
  { id: "f1", userId: "u1", name: "Fatema Begum", relation: "Mother", dob: "1965-03-10", vaccinationStatus: "complete" },
  { id: "f2", userId: "u1", name: "Rahim Adil", relation: "Father", dob: "1960-07-22", vaccinationStatus: "partial" },
];

const mockNotifications: Notification[] = [
  { id: "n1", userId: "u1", type: "reminder", title: "Appointment Reminder", message: "Your appointment is on 12 May 2026 at 10:30 AM.", read: false, createdAt: "2026-05-10T08:00:00Z" },
  { id: "n2", userId: "u1", type: "broadcast", title: "New Vaccine Available", message: "Booster doses now available at all centers.", read: true, createdAt: "2026-05-08T10:00:00Z" },
];

const nextAppointment = mockAppointments[0];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">

      {/* Hero Summary */}
      <section aria-labelledby="hero-heading">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
          <h1 id="hero-heading" className="text-2xl font-bold mb-1">Welcome back, Istiak 👋</h1>
          {nextAppointment && (
            <p className="text-blue-100 text-sm mb-4">
              Next appointment: {formatDate(nextAppointment.date)} — {nextAppointment.centerName} — {nextAppointment.vaccineType} — {nextAppointment.time}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <Link href="/book">
              <Button className="bg-white text-blue-600 hover:bg-blue-50">
                <Calendar size={16} className="mr-2" /> Book a new appointment
              </Button>
            </Link>
            <Link href="/vaccine-card">
              <Button variant="ghost" className="border border-white/40 text-white hover:bg-white/10">
                <CreditCard size={16} className="mr-2" /> My Vaccine Card
              </Button>
            </Link>
            <Link href="/family">
              <Button variant="ghost" className="border border-white/40 text-white hover:bg-white/10">
                <UserPlus size={16} className="mr-2" /> Add Family Member
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">

          {/* Upcoming Appointments */}
          <section aria-labelledby="appointments-heading">
            <h2 id="appointments-heading" className="text-lg font-semibold mb-3">Upcoming Appointments</h2>
            <ul aria-live="polite" className="space-y-3">
              {mockAppointments.length > 0 ? (
                mockAppointments.map((a) => (
                  <li key={a.id}>
                    <AppointmentCard appointment={a} />
                  </li>
                ))
              ) : (
                <Card>
                  <CardContent className="text-sm text-gray-500">No upcoming appointments.</CardContent>
                </Card>
              )}
            </ul>
          </section>

          {/* Family Snapshot */}
          <section aria-labelledby="family-heading">
            <div className="flex items-center justify-between mb-3">
              <h2 id="family-heading" className="text-lg font-semibold">Family</h2>
              <Link href="/family" className="text-sm text-blue-600 hover:underline">Manage</Link>
            </div>
            <ul className="space-y-3">
              {mockFamily.map((m) => (
                <li key={m.id}>
                  <FamilyCard member={m} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-6">

          {/* Recent Notifications */}
          <section aria-labelledby="notif-heading">
            <Card>
              <CardHeader>
                <CardTitle id="notif-heading">Recent Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockNotifications.map((n) => (
                  <div key={n.id} className="flex items-start gap-2">
                    {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" aria-label="Unread" />}
                    <div>
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-gray-500">{n.message}</p>
                    </div>
                  </div>
                ))}
                <Link href="/notifications" className="block text-sm text-blue-600 hover:underline pt-1">
                  View all notifications
                </Link>
              </CardContent>
            </Card>
          </section>

          {/* Health Summary */}
          <section aria-labelledby="health-heading">
            <Card>
              <CardHeader>
                <CardTitle id="health-heading">Health Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-500">No recent side-effect reports.</p>
                <Link href="/tracker">
                  <Button variant="secondary" size="sm" className="w-full">
                    <AlertTriangle size={14} className="mr-2" /> Report Side Effect
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </section>

          {/* Footer CTA */}
          <Link href="/vaccine-card">
            <Button variant="secondary" className="w-full">
              <Download size={14} className="mr-2" /> Download Vaccine Card
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
