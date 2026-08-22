# 🛡️ ResolveIQ — AI-Powered Campus Grievance Triage & Resolution Platform

**ResolveIQ** is an end-to-end full-stack web application designed to modernize campus grievance submission, AI-powered classification, order-style student tracking, and administrative resolution workflows.

---

## ✨ Features & Key Capabilities

- **🤖 AI Grievance Classification**: Uses Gemini AI via Spring WebClient to automatically determine department routing, assign priority levels (Critical, High, Medium, Low), and generate instant reassurance messages for students.
- **🎒 Student Self-Service Portal (`/report` & `/track`)**:
  - Plain language grievance submission.
  - Generates unique **6-character Tracking IDs** (e.g. `RQ-A3F9K2`).
  - **4-Stage Interactive Stepper**: Visual timeline (`Submitted` ➔ `AI Triaged` ➔ `In Progress` ➔ `Resolved`).
- **🔐 Passcode-Gated Resolver Dashboard (`/admin`)**:
  - Stat cards with SaaS lift design & metrics.
  - Critical escalation alert banner.
  - **Animated Recharts Bar Chart**: Department distribution with interactive tooltips and summary stats.
  - Filterable complaint table with status dropdown controls & AI recommended resolution actions.
- **🎨 Official Brand Identity & Global Theme System**:
  - Grounded in trustworthy **Deep Forest Green (`#1B4332`)** and **Warm Amber (`#D97706`)**.
  - Global `ThemeContext` supporting **Light Mode (Default)**, **Dark Mode (`#14201A`)**, and **System Auto**.
  - Session and `localStorage` persistence with smooth CSS theme transitions.

---

## 🛠️ Tech Stack

### Backend
- **Java 17 / Spring Boot 3.3.4**
- **Spring Data JPA & H2 In-Memory Database**
- **Spring WebClient** for AI integration
- **Maven** build tool

### Frontend
- **React 18 & Vite**
- **React Router DOM v6**
- **Tailwind CSS**
- **Lucide React Icons & Recharts**
- **Axios**

---

## 🚀 Quickstart & Setup

### Prerequisites
- JDK 17 or higher
- Node.js v18 or higher

### 1. Run Backend Server
```bash
cd backend
./mvnw spring-boot:run
```
The backend server runs on `http://localhost:8080`.

### 2. Run Frontend Server
```bash
cd frontend
npm install
npm run dev
```
The frontend dev server runs on `http://localhost:5173`.

---

## 🔒 Administrator Credentials
- **Passcode**: `admin123`
