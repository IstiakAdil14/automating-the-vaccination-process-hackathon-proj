# 💉 VaccinationBD — Automated Vaccination Management System

> A production-grade, AI-powered vaccination platform for Bangladesh — built to digitize the end-to-end vaccination workflow for citizens, health workers, and government authorities.

---

## 🗂️ Sub-Project Repositories

| Project | Description | Port | Repo |
|---|---|---|---|
| 🛠️ **Admin** | Government authority dashboard — analytics, staff, centers, supply chain | `3001` | [vaccination-admin →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin) |
| 👤 **Citizen** | Citizen-facing app — registration, booking, vaccine passport, AI chatbot | `3000` | [vaccination-citizen →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users) |
| 🏥 **Vaccination Centers** | Center & health worker portal — slots, inventory, queue, offline support | `3002` | [vaccination-centers →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers) |

---

## 🎯 Problem Statement

Bangladesh's vaccination process is largely paper-based and fragmented — citizens struggle to find centers, book appointments, and track their records. Health workers manage queues manually, and government authorities lack real-time visibility into vaccination coverage. VaccinationBD solves all of this in one unified digital platform.

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    VaccinationBD Platform                │
├──────────────┬──────────────────┬───────────────────────┤
│  Citizen App │  Admin Dashboard │  Vaccination Centers  │
│  (port 3000) │   (port 3001)    │     (port 3002)       │
├──────────────┴──────────────────┴───────────────────────┤
│              Next.js API Routes + Server Actions         │
├─────────────────────────────────────────────────────────┤
│                  MongoDB Atlas (vaccinationDB)           │
└─────────────────────────────────────────────────────────┘
```

All three apps are **independent Next.js projects** sharing one **MongoDB Atlas** database. Each is deployed separately on **Vercel**.

```
GitHub
├── vaccination-admin    → Vercel Project A  (port 3001 locally)
├── vaccination-citizen  → Vercel Project B  (port 3000 locally)
└── vaccination-centers  → Vercel Project C  (port 3002 locally)
                                    ↓
                         MongoDB Atlas — vaccinationDB
```

---

## 👥 User Roles

| Role | App | Responsibilities |
|---|---|---|
| 👤 Citizen | vaccination-citizen | Register, book appointments, manage family, track vaccination history, download vaccine passport |
| 👨‍⚕️ Health Worker / Staff | vaccination-centers | Record vaccinations, manage walk-ins, handle inventory, operate offline |
| 🛠️ Admin | vaccination-admin | Manage centers & staff, view analytics, monitor supply chain, detect fraud |

---

## 👤 Citizen App — Features & Pages

**Live at:** [vaccination-citizen →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users)

### Pages Built
| Route | Description |
|---|---|
| `/` | Landing page — hero, stats bar, features grid, how it works, testimonials |
| `/login` | Email + OTP login |
| `/register` | NID/Birth certificate registration with OTP verification |
| `/forgot-password` | Password reset via OTP |
| `/dashboard` | Citizen dashboard — next appointment, vaccination status, quick actions, AI insight strip, reminders |
| `/appointments` | Book, view, and reschedule appointments |
| `/family` | Add and manage family members |
| `/vaccine-card` | QR-based digital vaccine passport |
| `/notifications` | In-app notification center |
| `/profile` | Profile management + password change |
| `/centers` | Map-based vaccination center finder with filters |
| `/health-guide` | Vaccine checker, emergency info |
| `/news` | Vaccination news feed with detail pages |
| `/programs` | Government vaccination programs |
| `/support/faq` | FAQ page |
| `/support/about` | About the platform |

### Key Features
- 🔐 NID / Birth certificate registration with email OTP
- 👨‍👩‍👧 Family member management — book for the whole family
- 📅 AI-powered appointment booking with slot availability
- 🗺️ Google Maps-based center discovery with real-time availability
- 📱 QR-based digital vaccine passport (downloadable)
- 🔔 Push notifications (Web Push / VAPID) + email reminders
- 🤖 AI recommendation engine (`/api/ai/recommend`)
- 💬 AI chatbot widget (24/7 assistance)
- 📷 OCR scan for paper vaccine cards *(planned)*
- 🩺 Side-effect / reaction reporting (guest + authenticated)
- 🌐 Bangla / English localization (`/locales/bn.json`, `/locales/en.json`)
- 📶 Offline banner + Service Worker support
- 🎨 Dark/Light mode, Framer Motion animations, glassmorphism UI

---

## 🛠️ Admin App — Features & Pages

**Live at:** [vaccination-admin →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin)

### Pages Built
| Route | Description |
|---|---|
| `/login` | Admin login with WebAuthn (passkey) support |
| `/dashboard` | KPI row, trend charts, division table, pending approvals, system health |
| `/centers` | Centers data table, center detail sheet, edit/suspend dialogs, performance compare |
| `/staff` | Staff data table, create/suspend/detail dialogs, bulk import, staff requests panel |
| `/users` | Citizen search, profile drawer, identity verification, duplicate resolution, GDPR export |
| `/heatmap` | Vaccination heatmap with filter panel, legend, underserved overlay, drill-down, export |
| `/fraud` | Fraud dashboard KPIs, live alert banner, fraud alerts list, QR tamper reports, national audit log, case investigation drawer |
| `/supply` | National stock overview, per-center stock table, restock request queue, dispatch log, expiry/wastage tracker, AI forecast panel |
| `/reports` | Quick reports, custom report builder, scheduled reports, report preview, public data export |
| `/broadcast` | Message composer, audience builder, recipient preview, schedule panel, delivery report, broadcast history |
| `/settings` | RBAC editor, vaccine master list, platform policies, API key manager, localization manager, settings audit trail |

### Key Features
- 📊 Advanced analytics dashboard with KPIs, trend charts, division-level breakdown
- 🗺️ Geo-based vaccination heatmap with underserved area overlay
- 🏥 Full center lifecycle management (create, edit, suspend, performance compare)
- 👨‍⚕️ Staff account creation, assignment to centers, bulk import, shift management
- 🔍 Citizen search with identity verification and duplicate resolution
- 🚨 Real-time fraud detection with SSE live alerts stream (`/api/admin/fraud/stream`)
- 📦 Supply chain monitoring — stock levels, expiry tracking, AI demand forecasting
- 📢 Nationwide broadcast system with audience targeting and scheduling
- 📋 Custom report builder with scheduled delivery and public data export
- 🔑 RBAC editor, API key management, platform policy configuration
- 🔔 Real-time notification stream (`/api/admin/notifications/stream`)
- 🔐 WebAuthn (passkey) authentication support

---

## 🏥 Vaccination Centers App — Features & Pages

**Live at:** [vaccination-centers →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers)

### Planned Features
- Center registration & profile management
- Daily slot/capacity configuration
- Walk-in patient handling & queue/token management
- Vaccination record entry
- Inventory & stock monitoring
- Offline-first operation with background sync (Service Workers + IndexedDB)
- Fraud/duplicate detection alerts
- Staff shift scheduling & performance tracking

> 🚧 This app is currently under active development.

---

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16+, TypeScript |
| Styling | Tailwind CSS, ShadCN UI, Radix UI, Framer Motion |
| Icons | Lucide Icons |
| Database | MongoDB Atlas |
| Auth | NextAuth.js (JWT + WebAuthn/Passkeys) |
| AI | OpenAI API |
| Maps | Google Maps API, Leaflet.js (heatmap) |
| Notifications | Gmail (OTP), Web Push (VAPID), Twilio (SMS) |
| OCR | Tesseract.js *(planned)* |
| Offline | Service Workers + IndexedDB |
| Testing | Jest, Playwright (E2E) |
| Deployment | Vercel (3 independent projects) |

---

## 🗄️ Database — MongoDB Atlas (`vaccinationDB`)

### Collections

```
Users               { role: citizen|staff|admin, centerId?, nid?, dob }
FamilyMembers       { userId, name, dob, relation, vaccinations[] }
Appointments        { userId, centerId, date, slot, status, vaccineType }
VaccinationRecords  { userId, centerId, staffId, vaccineType, dose, date }
Centers             { name, location, capacity, vaccines[], staffIds[], status }
Inventory           { centerId, vaccineType, quantity, expiryDate }
Notifications       { userId, type, message, read, createdAt }
PushSubscriptions   { userId, endpoint, keys }
Broadcasts          { title, message, audience, scheduledAt, status }
FraudAlerts         { type, centerId, userId?, severity, status, createdAt }
ReportLogs          { type, generatedBy, createdAt, fileUrl }
Settings            { key, value, updatedBy, updatedAt }
StaffRequests       { centerId, type, status, requestedAt }
```

### Key Relations
- `Users (staff)` → `centerId` → `Centers`
- `Appointments` → `userId`, `centerId`
- `VaccinationRecords` → `userId`, `centerId`, `staffId`
- `FamilyMembers` → `userId` (parent citizen)

---

## 🔌 API Overview

### Citizen APIs
```
POST  /api/auth/register          — NID/Birth registration
POST  /api/auth/send-otp          — Send OTP to email
POST  /api/auth/verify-otp        — Verify OTP
POST  /api/auth/login             — Login
POST  /api/auth/logout            — Logout
POST  /api/auth/forgot-password   — Password reset
GET   /api/centers                — List centers
GET   /api/centers/:id/availability — Slot availability
POST  /api/appointments/book      — Book appointment
GET   /api/appointments/next      — Next upcoming appointment
POST  /api/appointments/:id/reschedule — Reschedule
GET   /api/family                 — Get family members
POST  /api/family                 — Add family member
GET   /api/vaccine-card           — Get QR vaccine passport
GET   /api/vaccinations           — Vaccination history
POST  /api/ai/recommend           — AI vaccine recommendation
POST  /api/push/subscribe         — Subscribe to push notifications
GET   /api/notifications          — Get notifications
GET   /api/public/stats           — Public vaccination stats
POST  /api/guest/reaction-report  — Report side effects (guest)
POST  /api/guest/support-ticket   — Submit support ticket
```

### Admin APIs
```
GET   /api/admin/centers          — List all centers
POST  /api/admin/centers          — Create center
PATCH /api/admin/centers/:id      — Update center
GET   /api/admin/staff            — List staff
POST  /api/admin/staff            — Create staff account
PATCH /api/admin/staff/:id        — Update/suspend staff
GET   /api/admin/staff/requests   — Staff requests queue
GET   /api/admin/fraud            — Fraud alerts
GET   /api/admin/fraud/stream     — SSE live fraud stream
GET   /api/admin/notifications/stream — SSE live notifications
GET   /api/admin/search           — Global search
```

---

## 🔐 Security

- Role-based access control (RBAC) — citizen / staff / admin
- JWT sessions via NextAuth.js
- WebAuthn / Passkey support (admin)
- Email OTP for citizen registration & login
- QR tamper detection for vaccine passports
- Duplicate identity detection
- Fraud detection with real-time SSE alerts
- HTTPS enforced on all Vercel deployments
- GDPR-compliant data export for citizen accounts

---

## 🔐 Environment Variables

Each sub-project has its own `.env.local`. Common variables across all three:

```env
NEXTAUTH_SECRET=
NEXTAUTH_URL=
MONGODB_URI=
OPENAI_API_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
GMAIL_USER=
GMAIL_APP_PASSWORD=
NEXT_PUBLIC_VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_EMAIL=
CRON_SECRET=
```

See each sub-project's `.env.example` for the full list.

---

## 📌 Feature Status

| Feature | Admin | Citizen | Centers |
|---|---|---|---|
| Auth (JWT + OTP) | ✅ | ✅ | 🚧 |
| WebAuthn / Passkey | ✅ | — | — |
| Dashboard | ✅ | ✅ | 🚧 |
| Center Management | ✅ | 🗺️ Map view | 🚧 |
| Appointment Booking | — | 🚧 | 🚧 |
| Family Management | — | ✅ | — |
| Vaccine Passport (QR) | — | 🚧 | — |
| Push Notifications | ✅ | ✅ | 🔜 |
| Heatmap | ✅ | — | — |
| Fraud Detection | ✅ | — | 🔜 |
| Supply Chain | ✅ | — | 🔜 |
| Broadcast System | ✅ | — | — |
| Reports | ✅ | — | — |
| AI Recommendation | — | ✅ | — |
| AI Chatbot | — | 🔜 | — |
| OCR Vaccine Card | — | 🔜 | — |
| Offline Mode | — | 🚧 | 🔜 |
| Bangla Localization | — | 🚧 | — |

✅ Done &nbsp; 🚧 In Progress &nbsp; 🔜 Planned &nbsp; — Not applicable

---

## 🚀 Milestones

| Milestone | Scope | Status |
|---|---|---|
| M1 | Auth + core DB models (all 3 apps) | ✅ Done |
| M2 | Admin dashboard — all 10 pages | ✅ Done |
| M3 | Citizen app — all pages + APIs | 🚧 In Progress |
| M4 | Centers app — core portal | 🚧 In Progress |
| M5 | AI chatbot + OCR | 🔜 Planned |
| M6 | Offline mode + PWA (centers) | 🔜 Planned |
| M7 | Bangla localization + production launch | 🔜 Planned |

---

## 🔗 Quick Links

- 📄 [Product Requirements Document (PRD)](./PRD.md)
- 🛠️ [Admin Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin)
- 👤 [Citizen Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users)
- 🏥 [Vaccination Centers Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers)

---

## 🌍 Localization

| Language | Status |
|---|---|
| English 🇬🇧 | ✅ |
| Bangla 🇧🇩 | 🚧 In Progress |

---

## 📄 License

MIT
