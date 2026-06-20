# 🌿 GreenCampus AI

> An AI-powered sustainability complaint management system for college campuses.

[![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)](https://www.mongodb.com/)
[![Gemini AI](https://img.shields.io/badge/AI-Gemini%201.5-blue)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🚀 Features

- 🤖 **AI-Powered Analysis** – Gemini AI classifies complaints by category, priority, and generates recommendations
- 📊 **Admin Dashboard** – Recharts-powered pie, bar, and line charts for real-time insights
- 🌊 **Sustainability Metrics** – Water saved (liters), energy saved (kWh), waste improvements
- 🔍 **Search & Filter** – Filter complaints by status, category, and keyword
- 📱 **Fully Responsive** – Mobile-first glassmorphism design
- 🎯 **SDG Aligned** – Supports SDG 11, 12, 13

---

## 🛠️ Tech Stack

| Layer     | Technology                         |
|-----------|-------------------------------------|
| Frontend  | React.js + Vite + Tailwind CSS      |
| Backend   | Node.js + Express.js                |
| Database  | MongoDB + Mongoose                  |
| AI        | Google Gemini 1.5 Flash             |
| Charts    | Recharts                            |
| Icons     | Lucide React                        |
| Notifications | React Toastify                  |

---

## 📁 Project Structure

```
GreenCampus-AI/
├── client/          # React Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
└── server/          # Node.js Express Backend
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    └── server.js
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Google Gemini API key (free at https://aistudio.google.com/)

### 1. Clone & Setup Backend

```bash
cd GreenCampus-AI/server
npm install
```

Create `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/greencampus
GEMINI_API_KEY=your_gemini_api_key_here
```

Start server:
```bash
npm run dev
```

### 2. Setup Frontend

```bash
cd GreenCampus-AI/client
npm install
```

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

### 3. Access the App

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

---

## 🌐 API Endpoints

| Method | Endpoint                 | Description               |
|--------|--------------------------|---------------------------|
| POST   | `/api/complaints`        | Submit new complaint      |
| GET    | `/api/complaints`        | Get all complaints        |
| GET    | `/api/complaints/stats`  | Get dashboard statistics  |
| GET    | `/api/complaints/:id`    | Get single complaint      |
| PUT    | `/api/complaints/:id`    | Update complaint status   |
| DELETE | `/api/complaints/:id`    | Delete complaint          |

---

## 🎨 Pages

| Route        | Description                          |
|--------------|--------------------------------------|
| `/`          | Home - Hero, Features, SDG Cards     |
| `/submit`    | Submit Complaint with AI Analysis    |
| `/history`   | Student Complaint History            |
| `/dashboard` | Admin Dashboard with Charts          |
| `/manage`    | Admin Complaint Management           |
| `/insights`  | Sustainability Impact Metrics        |

---

## 🧠 AI Analysis

When a complaint is submitted:
1. Text is sent to **Gemini 1.5 Flash**
2. AI returns: Category, Priority, Impact, Recommendation, Reason
3. If Gemini fails → **keyword-based fallback** runs automatically
4. Result stored in MongoDB and displayed to user

---

## 🌱 Sustainability Metrics

| Metric | Calculation |
|--------|-------------|
| Water Saved | Resolved Water Waste complaints × 250 liters |
| Energy Saved | Resolved Energy Waste complaints × 10 kWh |
| Waste Improved | Count of resolved Waste Management complaints |

---

## 📸 Sample Complaint

> "The water cooler near Block C is leaking continuously and wasting a lot of water."

**AI Output:**
- Category: Water Waste
- Priority: High
- Impact: Continuous water leakage can waste hundreds of liters per day
- Recommendation: Contact the plumbing department immediately

---

## 👨‍💻 Built for

Internship/Project evaluation demonstrating:
- Full-stack MERN development
- AI/ML API integration
- Clean code architecture
- Modern UI/UX design principles

---

*Made with 💚 for a greener campus*
