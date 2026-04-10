export type UserRole = "citizen" | "staff" | "admin";

export interface User {
  id: string;
  name: string;
  nid: string;
  phone: string;
  dob: string;
  address: string;
  role: UserRole;
  email?: string;
}

export interface FamilyMember {
  id: string;
  userId: string;
  name: string;
  relation: string;
  nid?: string;
  dob: string;
  vaccinationStatus: "complete" | "partial" | "none";
}

export interface Center {
  id: string;
  name: string;
  address: string;
  district: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
  walkInAllowed: boolean;
  vaccines: string[];
  capacity: number;
}

export interface Slot {
  id: string;
  centerId: string;
  date: string;
  time: string;
  available: number;
  total: number;
}

export interface Appointment {
  id: string;
  userId: string;
  centerId: string;
  centerName: string;
  familyMemberId?: string;
  vaccineType: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
  qrCode?: string;
}

export interface VaccineDose {
  id: string;
  date: string;
  center: string;
  vaccineType: string;
  batchNumber: string;
  staffName: string;
}

export interface VaccineCard {
  userId: string;
  name: string;
  nid: string;
  doses: VaccineDose[];
  qrCode: string;
  verified: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: "appointment" | "reminder" | "broadcast" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface SideEffectReport {
  id: string;
  userId: string;
  date: string;
  symptoms: string[];
  severity: "mild" | "moderate" | "severe";
  notes: string;
  staffResponse?: string;
}

export interface CheckinToken {
  id: string;
  tokenNumber: number;
  centerId: string;
  userId: string;
  estimatedWait: number;
  status: "waiting" | "called" | "done";
}

export interface FaqItem {
  id: string;
  category: "booking" | "vaccine-safety" | "vaccine-card" | "technical";
  question: string;
  answer: string;
}
