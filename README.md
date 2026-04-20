# 💉 Vaccination Management System — Main Repository

This is the **root repository** for the Automated Vaccination Management System. The platform is split into **3 independent Next.js projects**, each with its own repository, deployment, and codebase.

---

## 🗂️ Sub-Project Repositories

| Project | Description | Port | Repo |
|---|---|---|---|
| 🛠️ **Admin** | Government authority dashboard — analytics, staff, centers, supply chain | `3001` | [vaccination-admin →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin) |
| 👤 **Citizen** | Citizen-facing app — registration, booking, vaccine passport, AI chatbot | `3000` | [vaccination-citizen →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users) |
| 🏥 **Vaccination Centers** | Center & health worker portal — slots, inventory, queue, offline support | `3002` | [vaccination-centers →](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers) |

---

## 🏗️ Architecture Overview

```
vaccination-project/          ← this repo (docs + overview only)
├── admin/                    → https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin
├── citizen/                  → https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users
└── vaccination-centers/      → https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers
```

All three apps share the same **MongoDB Atlas** database (`vaccinationDB`) and communicate via internal API calls. Each is deployed independently on **Vercel**.

---

## 🧱 Shared Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16+, TypeScript |
| Styling | Tailwind CSS, ShadCN UI, Framer Motion |
| Database | MongoDB Atlas |
| Auth | NextAuth.js |
| AI | OpenAI API |
| Maps | Google Maps API |
| Notifications | Gmail / Twilio |
| Deployment | Vercel (per project) |

---

## 🔗 Quick Links

- 📄 [Product Requirements Document (PRD)](./PRD.md)
- 🛠️ [Admin Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-admin)
- 👤 [Citizen Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-general-users)
- 🏥 [Vaccination Centers Repo](https://github.com/IstiakAdil14/automating-the-vaccination-process-hackathon-project-centers)

---

## 🔐 Shared Environment Variables

Each sub-project has its own `.env.local`. Common variables:

```env
NEXTAUTH_SECRET=
MONGODB_URI=
OPENAI_API_KEY=
GOOGLE_MAPS_API_KEY=
```

See each sub-project's `.env.example` for the full list.

---

## 📌 Feature Status

| Feature | Admin | Citizen | Centers |
|---|---|---|---|
| Auth | ✅ | ✅ | 🚧 |
| Dashboard | ✅ | ✅ | 🚧 |
| Booking | — | 🚧 | 🚧 |
| AI Chatbot | — | 🔜 | — |
| OCR | — | 🔜 | — |
| Offline Mode | — | — | 🔜 |

---

## 📄 License

MIT
