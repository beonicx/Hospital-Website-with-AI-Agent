# 🏥 MediCare Plus — Hospital Website

A full-stack hospital management website with modern dark UI, AI health assistant powered by Claude, and complete pagination.

---

## 📁 Folder Structure

```
hospital-app/
├── frontend/                          # Next.js 14 + Tailwind CSS
│   ├── app/
│   │   ├── layout.js                  # Root layout (Navbar, Footer, AIChat)
│   │   ├── page.js                    # Homepage
│   │   ├── globals.css                # Global styles + custom animations
│   │   ├── doctors/
│   │   │   └── page.js                # Doctors page with search + pagination
│   │   ├── departments/
│   │   │   └── page.js                # Departments page with pagination
│   │   └── appointments/
│   │       └── page.js                # Appointment booking form
│   ├── components/
│   │   ├── Navbar.js                  # Responsive navbar with scroll effect
│   │   ├── Hero.js                    # Hero section with floating cards
│   │   ├── StatsBar.js                # Key stats banner
│   │   ├── DepartmentsSection.js      # Departments grid (homepage)
│   │   ├── DoctorsSection.js          # Featured doctors (homepage)
│   │   ├── DoctorCard.js              # Reusable doctor card
│   │   ├── WhyChooseUs.js             # Features section
│   │   ├── Testimonials.js            # Patient testimonials
│   │   ├── AppointmentCTA.js          # Call-to-action section
│   │   ├── Pagination.js              # Reusable pagination component
│   │   ├── AIChat.js                  # 🤖 AI Chat powered by Claude
│   │   └── Footer.js                  # Footer with links and contact
│   ├── next.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── backend/                           # Node.js + Express
    ├── src/
    │   ├── server.js                  # Main Express server
    │   ├── data/
    │   │   ├── doctors.js             # 12 mock doctors with full profiles
    │   │   └── departments.js         # 8 departments with services
    │   └── routes/
    │       ├── doctors.js             # GET /api/doctors (paginated, filtered)
    │       ├── departments.js         # GET /api/departments (paginated)
    │       ├── appointments.js        # POST/GET /api/appointments + slots
    │       └── aiAgent.js             # 🤖 AI endpoints (/chat, /symptom-check)
    ├── .env.example
    └── package.json
```

---

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
npm install
npm run dev
# Backend runs on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

---

## 🔑 Environment Variables

### Backend `.env`
```
PORT=5000
NODE_ENV=development
ANTHROPIC_API_KEY=your_key_here      # Get from console.anthropic.com
FRONTEND_URL=http://localhost:3000
```

### Frontend `.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/doctors?page=1&limit=6&search=&specialty=&sort=rating` | Paginated doctors |
| GET | `/api/doctors/:id` | Doctor by ID |
| GET | `/api/doctors/meta/specialties` | All specialties list |
| GET | `/api/departments?page=1&limit=8` | Paginated departments |
| GET | `/api/departments/:id` | Department by ID |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments/slots/:doctorId/:date` | Available time slots |
| POST | `/api/ai/chat` | AI health chat (Claude) |
| POST | `/api/ai/symptom-check` | Symptom to department mapper |

---

## ✨ Features

- **Modern Dark UI** — Navy/teal theme with glassmorphism, gradient text, floating animations
- **AI Health Assistant** — Claude-powered chatbot with conversation history, quick prompts, typing indicators
- **Symptom Checker** — AI maps symptoms to the right department
- **Pagination** — Smart paginator on doctors, departments pages with ellipsis
- **Advanced Filtering** — Search, specialty filter, availability, sort on doctors page
- **Appointment Booking** — Full form with doctor selection, date picker, slot picker
- **Fully Responsive** — Mobile-first design with collapsible navbar
- **Security** — Helmet, CORS, rate limiting, input validation

---

## 🛠️ Tech Stack

**Frontend:** Next.js 14, React 18, Tailwind CSS, Lucide React  
**Backend:** Node.js, Express 4, Anthropic SDK  
**AI:** Claude Sonnet (claude-sonnet-4-20250514)  
**Security:** Helmet, express-rate-limit, CORS  

---

## 📝 Production Notes

- Replace in-memory appointments store with PostgreSQL/MongoDB
- Add JWT authentication for patient accounts
- Add email notifications via SendGrid/Nodemailer
- Deploy frontend to Vercel, backend to Railway/Render
