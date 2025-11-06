# 🧭 The Exam Planner & Reminder System — Frontend

A modern and responsive frontend built with **React** and **Tailwind CSS** for managing exams, notes, and reminders efficiently.
This application is the frontend part of the full-stack **MERN** project — _Exam Planner & Reminder System_.

---

## 🚀 Features

- 🔐 Secure authentication (Login & Register)
- 🎓 Manage Exams — Add, view, sort, and delete exams
- 🗒️ Manage Notes — Nested notes with parent-child hierarchy
- ⏰ Reminders — Set and track reminders linked to specific exams
- 🧑‍💼 Admin Panel — View all users and their exams
- 🌗 Modern dark theme using Tailwind CSS
- 🧭 Protected routing (users can’t access dashboard without login)
- ⚡ Clean and minimal UI with responsive design

---

## 🏗️ Tech Stack

**Frontend:**

- React (v18+)
- Tailwind CSS
- React Router DOM
- Axios

**Backend:**

- Node.js / Express.js
- MongoDB (with Mongoose)
- JWT Authentication

---

## 📁 Folder Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Exams.jsx
│   │   ├── Notes.jsx
│   │   ├── Reminders.jsx
│   │   └── AdminPanel.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Bhumesh2001/The_Exam_Planner_And_Reminder_System_Frontend
cd exam-planner-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the frontend root (if needed):

```bash
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

### 4. Run the app

```bash
npm run dev
```

This starts the app on **[http://localhost:5173](http://localhost:5173)** (Vite) or **[http://localhost:3000](http://localhost:3000)** (CRA).

---

## 🧩 Available NPM Scripts

| Command         | Description                                               |
| --------------- | --------------------------------------------------------- |
| `npm start`     | Run the app in production mode                            |
| `npm run dev`   | Run the app in development mode (hot reload)              |
| `npm run build` | Create optimized production build                         |
| `npm run lint`  | Lint and fix code issues (optional if ESLint setup added) |

---

## 🧠 API Configuration

All API requests are handled from `/src/services/api.js`.
Example setup:

```js
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export const setToken = (token) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

export default api;
```

---

## 🔒 Protected Routes

The app includes a `ProtectedRoute` component that prevents unauthenticated users from accessing pages like:

- Dashboard
- Exams
- Notes
- Reminders
- Admin Panel

Only logged-in users can access these routes.
Unauthenticated users are redirected to `/login`.

---

## 🧮 Pages Overview

| Page            | Description                                          |
| --------------- | ---------------------------------------------------- |
| **Register**    | Create a new account                                 |
| **Login**       | Authenticate existing users                          |
| **Dashboard**   | View upcoming reminders & navigate to other sections |
| **Exams**       | Add, sort, and delete exams                          |
| **Notes**       | Create hierarchical notes structure                  |
| **Reminders**   | Create reminders linked to exams                     |
| **Admin Panel** | View all users and exams (for admin role only)       |

---

## 🧱 Sample Data for Testing

### Example Exam Record

```json
{
  "title": "Data Structures Final Exam",
  "subject": "Computer Science",
  "date": "2025-12-10T09:30:00Z",
  "priority": 2
}
```

### Example Note Record

```json
{
  "title": "Database Normalization",
  "content": "Study normalization forms and their rules.",
  "parentNote": null
}
```

---

## 🎨 UI Design

- Fully responsive layout
- Dark modern theme
- Tailwind gradients and shadows for a glassmorphism effect
- Clean spacing and rounded components
- Unified navigation links for smooth transitions

---

## 🌍 Deployment

You can deploy this frontend easily on:

- **Vercel**
- **Netlify**
- **Render**

Make sure your backend (`/api`) is deployed and accessible from your environment variable.

---

## 👨‍💻 Author

**Bhumesh Kewat**
Software Engineer | Full Stack Developer
📧 [bhumesh21@navgurukul.org](mailto:bhumesh21@navgurukul.org)

---

## 🪪 License

This project is open source and available under the **MIT License**.

---

**✨ Built with passion using React + Tailwind CSS.**
