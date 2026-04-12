// ─── Landing page types ───────────────────────────────────────────────────────

export interface Feature {
  title: string;
  desc: string;
  color: string;
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface Step {
  step: string;
  title: string;
  desc: string;
}

export interface Testimonial {
  avatar: string; // initials only — no full name
  role: string;
  text: string;
}

export interface TrustBadge {
  label: string;
}

// ─── New landing page types ─────────────────────────────────────────────────

export interface Program {
  id: string;
  title: string;
  image: string;
  date: string;
  location: string;
  description: string;
  status: "Upcoming" | "Ongoing" | "Completed";
}

export interface Action {
  label: string;
  href: string;
  icon: string;
  color: string;
  description: string;
}

export interface InfoCard {
  icon: string;
  title: string;
  description: string;
  color: string;
}

// ─── Citizen dashboard types ──────────────────────────────────────────────────

export interface HomeStats {
  vaccinesReceived: number;
  vaccinesScheduled: number;
  nextAppointmentDate: string;
  nextAppointmentTime: string;
  familyMembersCount: number;
  overallProgress: number; // 0–100
}

export interface Appointment {
  id: string;
  vaccineName: string;
  date: string;
  time: string;
  centerName: string;
  centerAddress: string;
  status: "confirmed" | "pending" | "completed" | "cancelled";
  mapsUrl: string;
}

export interface Reminder {
  id: string;
  type: "appointment" | "dose" | "alert" | "info";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  status: "upcoming" | "ongoing" | "completed";
  ctaLabel: string;
  ctaHref: string;
}

export interface NewsArticle {
  id: string;
  category: "Research" | "Policy" | "Outbreak" | "Innovation" | "Global" | "Bangladesh";
  title: string;
  excerpt: string;
  source: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface FamilyMember {
  id: string;
  label: string;       // "Member 1" — no real names
  relation: string;
  progress: number;    // 0–100
  vaccinesGiven: number;
  vaccinesTotal: number;
}
