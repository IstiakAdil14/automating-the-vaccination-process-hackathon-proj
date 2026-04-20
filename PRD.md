# 📋 Product Requirements Document (PRD)
## Automated Vaccination Management System

**Version:** 1.0  
**Status:** In Progress  
**Last Updated:** 2025

---

## 1. Overview

A production-grade, AI-powered vaccination platform serving three user groups — **Citizens**, **Vaccination Center Staff**, and **Government Admins** — across three independent Next.js applications sharing a single MongoDB database.

---

## 2. Goals

- Digitize the end-to-end vaccination workflow in Bangladesh
- Reduce manual paperwork and appointment friction for citizens
- Give health authorities real-time visibility into vaccination coverage
- Support offline-first operation for centers with poor connectivity

---

## 3. User Roles

| Role | App | Description |
|---|---|---|
| Citizen | vaccination-citizen | Registers, books appointments, tracks vaccination history |
| Health Worker / Staff | vaccination-centers | Manages walk-ins, records vaccinations, handles inventory |
| Admin | vaccination-admin | Oversees all centers, staff, analytics, and supply chain |

---

## 4. Functional Requirements

### 4.1 Citizen App (`vaccination-citizen`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| C-01 | NID/Birth registration with OTP verification | P0 | ✅ |
| C-02 | Family member management | P0 | ✅ |
| C-03 | AI-powered appointment booking | P1 | 🚧 |
| C-04 | Map-based center discovery | P1 | 🚧 |
| C-05 | QR-based digital vaccine passport | P1 | 🚧 |
| C-06 | SMS/Email/In-app smart reminders | P1 | 🔜 |
| C-07 | OCR scan for paper vaccine cards | P2 | 🔜 |
| C-08 | Side-effect reporting | P2 | 🔜 |
| C-09 | AI chatbot (24/7) | P2 | 🔜 |
| C-10 | Bangla localization | P2 | 🔜 |

### 4.2 Vaccination Centers App (`vaccination-centers`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| V-01 | Center registration & profile management | P0 | 🚧 |
| V-02 | Daily slot/capacity configuration | P0 | 🚧 |
| V-03 | Walk-in patient handling | P0 | 🚧 |
| V-04 | Vaccination record entry | P0 | 🚧 |
| V-05 | Inventory & stock monitoring | P1 | 🔜 |
| V-06 | Queue/token management | P1 | 🔜 |
| V-07 | Offline operation + sync | P1 | 🔜 |
| V-08 | Fraud/duplicate detection alerts | P2 | 🔜 |
| V-09 | Staff shift scheduling | P2 | 🔜 |

### 4.3 Admin App (`vaccination-admin`)

| ID | Requirement | Priority | Status |
|---|---|---|---|
| A-01 | Analytics dashboard | P0 | ✅ |
| A-02 | Center management (CRUD) | P0 | ✅ |
| A-03 | Staff account creation & assignment | P0 | ✅ |
| A-04 | Vaccination heatmaps | P1 | 🚧 |
| A-05 | Supply chain monitoring | P1 | 🚧 |
| A-06 | Fraud detection & audit logs | P1 | 🚧 |
| A-07 | Nationwide broadcast/notifications | P2 | 🔜 |

---

## 5. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | SSR + React Server Components; API response < 500ms |
| Security | RBAC, JWT sessions, HTTPS, QR tamper detection |
| Availability | 99.9% uptime via Vercel Edge |
| Offline | Service Workers + IndexedDB for centers app |
| Scalability | Microservice-ready; indexed MongoDB queries |
| Accessibility | WCAG 2.1 AA via Radix UI / ShadCN |

---

## 6. Data Model

### Core Collections (MongoDB)

```
Users           { role: citizen | staff | admin, centerId? }
FamilyMembers   { userId, name, dob, relation }
Appointments    { userId, centerId, date, slot, status }
VaccinationRecords { userId, centerId, staffId, vaccineType, date }
Centers         { name, location, capacity, vaccines[], staffIds[] }
Inventory       { centerId, vaccineType, quantity, expiryDate }
Notifications   { userId, type, message, read, createdAt }
```

### Key Relations

- `Users (staff)` → `centerId` → `Centers`
- `Appointments` → `userId`, `centerId`
- `VaccinationRecords` → `userId`, `centerId`, `staffId`

---

## 7. API Design

```
POST  /api/auth/login
POST  /api/auth/register
GET   /api/centers
GET   /api/centers/:id/slots
POST  /api/appointments
GET   /api/appointments/:userId
POST  /api/vaccination/record
GET   /api/vaccine-card/:userId
GET   /api/admin/analytics
GET   /api/admin/centers
POST  /api/admin/staff
```

---

## 8. Tech Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 16+, TypeScript, Tailwind CSS |
| UI | ShadCN UI, Radix UI, Framer Motion, Lucide Icons |
| Backend | Next.js API Routes + Server Actions |
| Database | MongoDB Atlas |
| Auth | NextAuth.js (JWT + WebAuthn) |
| AI | OpenAI API |
| Maps | Google Maps API |
| Notifications | Gmail (OTP), Twilio (SMS) |
| OCR | Tesseract.js |
| Offline | Service Workers + IndexedDB |
| Testing | Jest, Playwright, Postman |
| Deployment | Vercel (3 separate projects) |

---

## 9. Deployment Architecture

```
GitHub
├── vaccination-admin    → Vercel Project A (port 3001 locally)
├── vaccination-citizen  → Vercel Project B (port 3000 locally)
└── vaccination-centers  → Vercel Project C (port 3002 locally)

Shared:
└── MongoDB Atlas (vaccinationDB)
```

---

## 10. Milestones

| Milestone | Scope | Target |
|---|---|---|
| M1 | Auth + core DB models (all 3 apps) | ✅ Done |
| M2 | Citizen booking + center slot management | 🚧 In Progress |
| M3 | Admin analytics + heatmaps | 🚧 In Progress |
| M4 | AI chatbot + OCR | 🔜 Planned |
| M5 | Offline mode + PWA | 🔜 Planned |
| M6 | Bangla localization + production launch | 🔜 Planned |

---

## 11. Out of Scope (v1)

- Payment gateway integration
- Multi-country support
- Native mobile apps (iOS/Android)
