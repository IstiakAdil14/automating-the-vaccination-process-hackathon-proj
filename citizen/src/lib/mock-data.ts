import type {
  Feature, Stat, Step, Testimonial, TrustBadge,
  HomeStats, Appointment, Reminder, Event, FamilyMember,
  Program, Action, InfoCard,
} from "@/types/home";

// ─── Landing page data ────────────────────────────────────────────────────────

export const features: Feature[] = [
  { title: "AI-Powered Booking",       desc: "Smart appointment scheduling that learns your preferences and finds the best slots near you.",   color: "#4f46e5", icon: "Calendar" },
  { title: "Digital Vaccine Passport", desc: "Tamper-proof QR-based vaccine card accepted globally. Always in your pocket.",                   color: "#10b981", icon: "QrCode"   },
  { title: "Family Management",        desc: "Manage vaccination records for your entire family from a single dashboard.",                      color: "#f59e0b", icon: "Users"    },
  { title: "AI Health Assistant",      desc: "24/7 AI chatbot answers your vaccine questions, side-effect concerns, and more.",                 color: "#8b5cf6", icon: "Brain"    },
  { title: "Real-Time Centers",        desc: "Live map showing nearby vaccination centers with slot availability and wait times.",              color: "#ef4444", icon: "MapPin"   },
  { title: "Smart Reminders",          desc: "Never miss a dose. Get SMS, email, and in-app reminders at the right time.",                     color: "#06b6d4", icon: "Bell"     },
];

export const stats: Stat[] = [
  { value: "2.4M+",  label: "Citizens Protected",  icon: "Shield" },
  { value: "98.7%",  label: "Satisfaction Rate",   icon: "Star"   },
  { value: "340+",   label: "Vaccination Centers", icon: "MapPin" },
  { value: "< 2min", label: "Avg Booking Time",    icon: "Zap"    },
];

export const steps: Step[] = [
  { step: "01", title: "Register with NID",  desc: "Quick verification using your National ID or Birth Certificate with OTP."           },
  { step: "02", title: "Book Appointment",   desc: "AI finds the best center and time slot based on your location and schedule."         },
  { step: "03", title: "Get Vaccinated",     desc: "Walk in, scan your QR code, and get vaccinated in minutes."                         },
  { step: "04", title: "Track & Share",      desc: "Your digital vaccine passport is instantly updated and shareable."                   },
];

export const testimonials: Testimonial[] = [
  { avatar: "FR", role: "Mother of 3",       text: "Managing my whole family's vaccination schedule used to be a nightmare. VaxCare made it effortless."       },
  { avatar: "KH", role: "Software Engineer", text: "The QR vaccine passport saved me at the airport. Instant verification, no paperwork."                      },
  { avatar: "NI", role: "General Physician", text: "I recommend VaxCare to all my patients. The reminders alone have improved compliance dramatically."         },
];

export const trustBadges: TrustBadge[] = [
  { label: "No credit card required" },
  { label: "Free forever"            },
  { label: "HIPAA compliant"         },
];

export const vaccinationPrograms: Program[] = [
  {
    id: "prog-001",
    title: "National Polio Immunization Day",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
    date: "May 3, 2025",
    location: "Nationwide — All Registered Centers",
    description: "Free polio vaccination for all children under 5. Bring your health card. Walk-ins welcome at all registered centers.",
    status: "Upcoming",
  },
  {
    id: "prog-002",
    title: "Measles–Rubella Campaign",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80",
    date: "Apr 28 – May 2, 2025",
    location: "Dhaka, Chittagong, Sylhet Divisions",
    description: "Targeted MR campaign across three divisions. Eligible age group: 9 months to 15 years. Walk-ins welcome.",
    status: "Upcoming",
  },
  {
    id: "prog-003",
    title: "COVID-19 Booster Drive",
    image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&q=80",
    date: "Apr 10 – Apr 20, 2025",
    location: "All Urban Health Centers",
    description: "4th dose booster available at all urban health centers. Limited slots — book early to secure your appointment.",
    status: "Ongoing",
  },
  {
    id: "prog-004",
    title: "Hepatitis B Awareness Drive",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
    date: "Mar 1 – Mar 31, 2025",
    location: "Dhaka & Chittagong Districts",
    description: "Free Hepatitis B screening and vaccination for adults aged 18–45. Three-dose schedule over 6 months.",
    status: "Completed",
  },
  {
    id: "prog-005",
    title: "Influenza Seasonal Campaign",
    image: "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80",
    date: "Jun 1 – Jun 30, 2025",
    location: "All Registered Centers",
    description: "Annual flu vaccine campaign for high-risk groups including elderly, pregnant women, and healthcare workers.",
    status: "Upcoming",
  },
  {
    id: "prog-006",
    title: "HPV Vaccination for Adolescents",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80",
    date: "May 15 – Jun 15, 2025",
    location: "Selected School Health Centers",
    description: "HPV vaccine for girls aged 10–14 years. Two-dose schedule. Conducted in partnership with school health programs.",
    status: "Upcoming",
  },
];

export const quickActionsLanding: Action[] = [
  { label: "Register",         href: "/register",     icon: "UserPlus",  color: "#4f46e5", description: "Create your free account" },
  { label: "Login",            href: "/login",        icon: "LogIn",     color: "#10b981", description: "Access your dashboard"    },
  { label: "Book Appointment", href: "/appointments", icon: "Calendar",  color: "#f59e0b", description: "Schedule a vaccination"   },
  { label: "Check Schedule",   href: "/appointments", icon: "ClipboardList", color: "#8b5cf6", description: "View upcoming programs" },
];

export const remindersInfo: InfoCard[] = [
  { icon: "Bell",       title: "Dose Reminders",    description: "Automated SMS and email alerts before every scheduled dose so you never miss a vaccination.",          color: "#4f46e5" },
  { icon: "HeartPulse", title: "Health Alerts",     description: "Instant notifications about new vaccination drives, outbreaks, and public health advisories in your area.", color: "#ef4444" },
  { icon: "RefreshCw",  title: "Follow-up Notices", description: "Smart follow-ups after each dose to confirm completion and remind you of the next dose in the series.",    color: "#10b981" },
];

// ─── Citizen dashboard data ───────────────────────────────────────────────────

export const homeStats: HomeStats = {
  vaccinesReceived: 3,
  vaccinesScheduled: 5,
  nextAppointmentDate: "Apr 24, 2025",
  nextAppointmentTime: "10:30 AM",
  familyMembersCount: 4,
  overallProgress: 60,
};

export const upcomingAppointment: Appointment = {
  id: "apt-001",
  vaccineName: "COVID-19 Booster (4th Dose)",
  date: "Apr 24, 2025",
  time: "10:30 AM",
  centerName: "Dhaka Medical Center",
  centerAddress: "Zahir Raihan Rd, Dhaka 1000",
  status: "confirmed",
  mapsUrl: "https://maps.google.com/?q=Dhaka+Medical+Center",
};

export const appointments: Appointment[] = [
  upcomingAppointment,
  {
    id: "apt-002",
    vaccineName: "Hepatitis B (Dose 3)",
    date: "May 12, 2025",
    time: "2:00 PM",
    centerName: "Square Hospital",
    centerAddress: "18/F West Panthapath, Dhaka 1205",
    status: "pending",
    mapsUrl: "https://maps.google.com/?q=Square+Hospital+Dhaka",
  },
];

export const reminders: Reminder[] = [
  { id: "rem-001", type: "appointment", title: "Upcoming Appointment",  description: "COVID-19 Booster in 3 days at Dhaka Medical Center.",          time: "2 hours ago", read: false },
  { id: "rem-002", type: "dose",        title: "Dose Due Soon",         description: "Hepatitis B Dose 3 is due next month. Book your slot early.",   time: "Yesterday",   read: false },
  { id: "rem-003", type: "alert",       title: "New Vaccination Drive", description: "Meningococcal vaccine drive announced for your region.",        time: "2 days ago",  read: true  },
  { id: "rem-004", type: "info",        title: "Passport Updated",      description: "Your digital vaccine passport has been updated successfully.",  time: "3 days ago",  read: true  },
];

export const events: Event[] = [
  {
    id: "evt-001",
    title: "National Polio Immunization Day",
    description: "Free polio vaccination for all children under 5. Bring your health card.",
    date: "May 3, 2025",
    location: "Nationwide — All Registered Centers",
    status: "upcoming",
    ctaLabel: "Register Now",
    ctaHref: "/appointments",
  },
  {
    id: "evt-002",
    title: "Measles–Rubella Campaign",
    description: "Targeted MR campaign across three divisions. Walk-ins welcome.",
    date: "Apr 28 – May 2, 2025",
    location: "Dhaka, Chittagong, Sylhet Divisions",
    status: "upcoming",
    ctaLabel: "View Details",
    ctaHref: "/appointments",
  },
  {
    id: "evt-003",
    title: "COVID-19 Booster Drive",
    description: "4th dose booster available at all urban health centers. Limited slots.",
    date: "Apr 10 – Apr 20, 2025",
    location: "All Urban Health Centers",
    status: "ongoing",
    ctaLabel: "Book Slot",
    ctaHref: "/appointments",
  },
];

export const familyMembers: FamilyMember[] = [
  { id: "fm-001", label: "Member 1", relation: "Self",   progress: 60,  vaccinesGiven: 3, vaccinesTotal: 5 },
  { id: "fm-002", label: "Member 2", relation: "Spouse", progress: 80,  vaccinesGiven: 4, vaccinesTotal: 5 },
  { id: "fm-003", label: "Member 3", relation: "Child",  progress: 40,  vaccinesGiven: 2, vaccinesTotal: 5 },
  { id: "fm-004", label: "Member 4", relation: "Parent", progress: 100, vaccinesGiven: 5, vaccinesTotal: 5 },
];
