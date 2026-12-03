<div align="center">

  <img src="public/images/jaimini_logo.png" alt="Jaimini Homeocare & Healing Centre Logo" width="84" height="84" />

  # Jaimini Homeocare & Healing Centre

  **Holistic Wellness, Classical Homeopathy & Energy Healing Portal for Dr. Niyati Rana**

  [![Next.js](https://img.shields.io/badge/Next.js-16.2.9-0B6B4F?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2.4-1A1A1A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-0B6B4F?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-D4AF37?style=for-the-badge&logo=tailwindcss&logoColor=1A1A1A)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.40-1A1A1A?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

  <p>
    <a href="#-overview">Overview</a> •
    <a href="#-key-features">Features</a> •
    <a href="#-zero-backend-architecture">Architecture</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-deployment">Deployment</a>
  </p>

</div>

---

## ✨ Overview

**Jaimini Homeocare & Healing Centre** is a modern, serene web application built for **Dr. Niyati Rana (BHMS, Reiki Master, Lama Fera Practitioner)** in Ahmedabad, India.

Designed with a luxury holistic aesthetic (*Forest Green*, *Sage*, *Cream White*, and *Warm Gold*), the portal showcases constitutional homeopathy, biofield energy healing, intuitive guidance, and a **live Google Sheets-powered Crystal Collection**—without requiring a traditional backend server or database.

---

## 🌟 Key Features

### 🩺 Holistic Modalities & Practice Showcase
- **Dedicated Service Pages**: Classical Homeopathy (`/services/homeopathy`), Usui Reiki Healing (`/services/reiki-healing`), Lama Fera Healing (`/services/lama-fera`), Tarot Reading (`/services/tarot-reading`), and Crystal Products (`/services/crystal-products`).
- **About Dr. Niyati Rana**: Interactive career timeline, verifiable qualification credentials modal, home-visit service areas across Ahmedabad, and unified FAQ accordions.
- **Auto-Scrolling Patient Reviews**: Smooth infinite horizontal testimonials ribbon (`ReviewCardsScroll`) that pauses automatically on hover and supports manual scroll/touch navigation.

### 💎 Dynamic Crystal Collection (Google Forms + Sheets CMS)
- **Live Sync Without a Database**: Dr. Niyati submits new crystal items via **Google Forms**; items automatically organize images in **Google Drive** and appear on the website via `/api/crystals`.
- **Easy Sheet Controls**: Edit descriptions/details directly in Google Sheets or toggle **`Website Status`** (`Active` / `Disabled`) to show or hide any crystal item in real time.
- **Cards & List Views**: Visitors can switch seamlessly between a responsive **Cards Grid** and a detailed **List View**, filter by **Categories** and **Healing Intention**, or take the **Crystal Matcher Quiz**.
- **Direct WhatsApp Inquiries**: Every crystal item includes a **"Know More on WhatsApp"** CTA pre-filled with that crystal's name and category.

### 📍 Contact, Booking & Satellite Map
- **Embedded Google Maps Satellite View**: Interactive clinic map centered on *Jaimini Homeocare & Healing Centre, Khokhra, Ahmedabad* with direct navigation links across the Contact page, About page, and Footer.
- **Direct WhatsApp & Mailto Appointment Requests**: Frictionless consultation scheduling via WhatsApp deep-links and structured email booking.

---

## ⚡ Zero-Backend Architecture

No MySQL, MongoDB, Express, or external CMS server is needed:

```text
  Google Form (Dr. Niyati submits item + image)
         │
         ▼
  Google Sheet ("Form Responses 1") + Google Drive (Auto-organized folders)
         │  • Edit any field directly in Sheet
         │  • Toggle Website Status: Active / Disabled
         ▼
  Google Apps Script Web App (JSON API via doGet)
         │
         ▼
  Next.js Route Handler (/api/crystals)  ──► Reads process.env.CRYSTALS_SHEET_API_URL
         │
         ▼
  Crystal Products UI (Cards View / List View / Dynamic Detail Pages / WhatsApp CTA)
```

---

## 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js `16.2.9`](https://nextjs.org/) (App Router, Turbopack, Route Handlers) |
| **UI Library** | [React `19.2.4`](https://react.dev/) & **TypeScript `5`** |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) |
| **Animations** | [Framer Motion `^12.40.0`](https://www.framer.com/motion/) |
| **Icons** | [Lucide React `^1.17.0`](https://lucide.dev/) & [React Icons `^5.6.0`](https://react-icons.github.io/react-icons/) |
| **Typography** | Google Fonts — *Playfair Display*, *Inter*, *Cormorant Garamond* |
| **CMS & Storage** | Google Forms, Google Sheets, Google Apps Script & Google Drive |
| **Integrations** | WhatsApp (`wa.me` deep-links) & Google Maps Satellite Embed |
| **Code Quality** | ESLint `^9` (`eslint-config-next`) |

---

## 📂 Project Structure

```text
├── public/
│   └── images/                 # Clinic branding, certificates, gallery & service visuals
├── src/
│   ├── app/
│   │   ├── about/              # Dr. Niyati Rana profile, reviews & FAQs
│   │   ├── api/crystals/       # Dynamic API route syncing live Google Sheet items
│   │   ├── blog/               # Holistic wellness articles
│   │   ├── contact/            # Booking form & Satellite Google Map view
│   │   ├── gallery/            # Clinic & healing environment gallery
│   │   ├── services/           # Homeopathy, Reiki, Lama Fera, Tarot & Crystal Products
│   │   ├── globals.css         # Tailwind v4 theme palette & custom utilities
│   │   ├── layout.tsx          # Root layout, Google Fonts & floating WhatsApp CTA
│   │   └── page.tsx            # Home landing page
│   ├── components/
│   │   ├── animations/         # ScrollReveal, CounterAnimation & IntroAnimation
│   │   ├── common/             # ReviewCardsScroll carousel
│   │   ├── ecommerce/          # Crystal catalog cards, list view, filters & matcher modal
│   │   └── layout/             # Navbar, Footer & PageHeader
│   ├── lib/
│   │   └── crystals-sheet.ts   # Google Sheet response mapper & environment fetch helper
│   └── types/
│       └── crystal-ecommerce.ts
├── .env.example                # Environment variable template (safe for Git)
├── next.config.ts              # Remote image domain allowlist
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/urrana1512/Jaimini-HomeoCare-Healing-Centre.git
cd Jaimini-HomeoCare-Healing-Centre
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env.local` (`.env.local` is git-ignored so secrets stay private):
```bash
cp .env.example .env.local
```
Set your deployed Google Apps Script Web App URL inside `.env.local`:
```env
CRYSTALS_SHEET_API_URL=https://script.google.com/macros/s/YOUR_APPS_SCRIPT_DEPLOYMENT_ID/exec
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment

Recommended platform: **[Vercel](https://vercel.com/)** (supports Next.js App Router and `/api/crystals` out of the box).

1. Import this GitHub repository into Vercel.
2. Under **Project Settings → Environment Variables**, add:
   - `CRYSTALS_SHEET_API_URL` = *(your deployed Google Apps Script Web App URL)*
3. Ensure your Google Drive crystal image folder has **"Anyone with the link → Viewer"** sharing enabled.
4. Click **Deploy**.

---

## 🏥 Clinic Information

**Jaimini Homeocare & Healing Centre**  
C-108 Saujanya Apartment, Nr. Anupam Cinema, Khokhra Road, Ahmedabad – 380021, Gujarat, India  
**Phone / WhatsApp:** `+91 93163 56317`

---

<div align="center">
  <sub>Built with care for holistic healing &amp; natural wellness.</sub>
</div>
