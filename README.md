# 💉 Automated Vaccination Management System

A production-grade, AI-powered vaccination platform built with **Next.js 16+**, featuring cutting-edge UI/UX, offline-first capability, and scalable architecture for Citizens, Health Workers, and Government Authorities.

---

## 🚀 Live Demo (Optional)

* 🔗 [https://your-app-url.com](https://your-app-url.com)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 👥 User Roles & Features

### 👤 Citizen

* Smart NID/Birth registration with OTP
* Family management system 👨👩👧
* AI-powered appointment booking
* Real-time center availability (map-based)
* Smart reminders (SMS/Email/In-app)
* QR-based digital vaccine passport
* OCR scan for paper vaccine cards
* Health tracking & side-effect reporting
* AI chatbot (24/7 assistance)

---

### 🏥 Vaccination Center

* Center registration & management
* Geo-location with Google Maps integration
* Daily capacity management
* Available vaccine types configuration
* Real-time slot availability tracking
* Walk-in patient handling
* Inventory & stock monitoring
* Queue/token management system
* Offline operation support (sync later)
* Fraud detection alerts (duplicate/invalid entries)

#### 👨‍⚕️ Staff (Managed via Admin)

* Staff accounts are **created by Admin** and assigned to centers
* Centers can view assigned staff
* Shift/schedule management (morning/evening)
* Performance tracking (vaccinations per day)
* Staff request system (center → admin approval)

---

### 🛠️ Admin

* Advanced analytics dashboard 📊
* Vaccination heatmaps (geo-based)
* Center & staff management
* Supply chain monitoring
* Fraud detection & audit logs
* Nationwide broadcast system

---

## 🎨 Advanced UI/UX Stack

* **Tailwind CSS** → Utility-first styling
* **ShadCN UI** → Accessible component system
* **Framer Motion** → Smooth animations & transitions
* **21st.dev UI patterns** → Modern, premium UI feel
* **Radix UI** → Headless UI primitives
* **Lucide Icons** → Clean icon system
* **Glassmorphism + Neumorphism touches**
* **Dark/Light mode support 🌙**

---

## 🧱 Tech Stack

| Layer         | Tech                                |
| ------------- | ----------------------------------- |
| Frontend      | Next.js 16+, TypeScript, Tailwind   |
| UI System     | ShadCN UI, Radix UI, Framer Motion  |
| Backend       | Next.js Server Actions / API Routes |
| Database      | MongoDB / PostgreSQL                |
| Auth          | NextAuth.js                         |
| AI            | OpenAI API                          |
| Maps          | Google Maps API                     |
| Notifications | Twilio / SendGrid                   |
| OCR           | Tesseract.js                        |
| Offline       | Service Workers + IndexedDB         |

---

## 🗄️ Database Overview

Core collections:

* Users (roles: citizen, staff, admin)
* FamilyMembers
* Appointments
* VaccinationRecords
* Centers
* Inventory
* Notifications

Key relations:

* `Users (staff) → centerId → Centers`
* `Centers → have many staff`
* `Appointments → centerId, userId`
* `VaccinationRecords → userId, centerId, staffId`

Supports indexed queries, relations via IDs, and scalable data handling.

---

## 🔌 API Design (Sample)

```
POST   /api/auth/login
GET    /api/centers
POST   /api/appointments
GET    /api/vaccine-card/:id
POST   /api/vaccination/record
GET    /api/admin/analytics
```

---

## 🧠 Architecture Highlights

* App Router + Server Components
* Server Actions for mutations
* Edge-ready APIs
* Modular folder structure
* Scalable microservice-ready design

---

## 📁 Project Structure

```
/app
  /(citizen)
  /(worker)
  /(admin)
  /api
/components
  /ui
  /shared
/lib
/hooks
/services
/public
```

---

## 🔐 Security

* Role-based access control (RBAC)
* JWT + secure sessions
* Audit logging system
* QR tamper detection
* Duplicate identity detection
* HTTPS enforced

---

## ⚡ Performance Optimizations

* Server-side rendering (SSR)
* React Server Components
* Image optimization
* API caching
* Lazy loading
* Edge deployment ready

---

## 🧪 Testing

* Unit testing (Jest)
* API testing (Postman)
* E2E testing (Playwright)

---

## 🔑 Environment Variables

```
NEXTAUTH_SECRET=
MONGODB_URI=
TWILIO_API_KEY=
GOOGLE_MAPS_API_KEY=
OPENAI_API_KEY=
```

---

## 🚀 Deployment

* Frontend: Vercel (Edge optimized)
* Backend: Vercel / Render
* Database: MongoDB Atlas / PostgreSQL

---

## 📸 Screenshots (Add Later)

* Dashboard UI
* Booking Interface
* QR Vaccine Card
* Admin Analytics Panel

---

## 📌 Feature Status

| Feature     | Status |
| ----------- | ------ |
| Auth        | ✅      |
| Booking     | 🚧     |
| OCR         | 🔜     |
| AI Features | 🔜     |

---

## 🌍 Localization

* English 🇬🇧
* Bangla 🇧🇩 (planned)

---

## 📄 License

MIT
