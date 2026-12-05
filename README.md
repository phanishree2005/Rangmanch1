<div align="center">

<!-- CINEMATIC HERO BANNER -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:040406,50:18140c,100:d4af61&height=210&section=header&text=RANGMANCH&fontSize=64&fontColor=f4e2b8&animation=fadeIn&fontAlignY=38&desc=India%27s%20Verified%20Cinema%20Casting%2C%20Escrow%20%26%20Production%20OS&descAlignY=62&descColor=d4af61&descSize=18" width="100%" alt="Rangmanch Cinema Banner" />

<br />

[![Next.js 16.4](https://img.shields.io/badge/Next.js-16.4_Turbopack-040406?style=for-the-badge&logo=next.js&logoColor=d4af61)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.3-040406?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x_Strict-040406?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_Postgres-040406?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com/)
[![Prisma v6](https://img.shields.io/badge/Prisma-ORM_v6.19-040406?style=for-the-badge&logo=prisma&logoColor=ffffff)](https://www.prisma.io/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Escrow_%26_HMAC-040406?style=for-the-badge&logo=razorpay&logoColor=3395FF)](https://razorpay.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_2.5_Flash-Studio_AI-040406?style=for-the-badge&logo=google-gemini&logoColor=d4af61)](https://ai.google.dev/)

<br />

<h3>
  <a href="#-the-problem--vision">Vision</a> &nbsp;•&nbsp;
  <a href="#-system-architecture">Architecture</a> &nbsp;•&nbsp;
  <a href="#-live-integrations">Live APIs</a> &nbsp;•&nbsp;
  <a href="#-108-tool-studio-director-suite">108 Studio Tools</a> &nbsp;•&nbsp;
  <a href="#-database-schema">Database</a> &nbsp;•&nbsp;
  <a href="#-quick-start">Quick Start</a>
</h3>

<br />

| 🎬 Studio Tools | 🧩 Modules | 🔌 Live API Routes | 🗄️ Postgres Models | 🛡️ Zero Audition Fees |
| :---: | :---: | :---: | :---: | :---: |
| **108 Tools** | **23 Modules (3–25)** | **13 Endpoints** | **5 Prisma Models** | **100% CINTAA Safe** |

</div>

---

## 🎯 The Problem & Vision

> **Indian cinema produces 1,800+ films and thousands of OTT/regional projects every year — yet casting and production workflows still suffer from fake casting calls, unpaid artist fees, leaked audition scripts, and fragmented compliance.**

**Rangmanch** unifies **Actor Discovery, Government KYC, Statutory Escrow, AI Script Intelligence, and On-Set Safety** into a single **Obsidian & Cinema Gold (`#D4AF61`)** operating system tailored for Bollywood, Tollywood, Kollywood, Mollywood, Sandalwood, and pan-Indian OTT studios.

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    UI["Next.js 16 App Router UI<br/>(108 Studio Tools + Cmd+K)"] --> Guard["API Guard & Rate Limiter<br/>(src/lib/apiGuard.ts)"]

    Guard --> Auth["Supabase Auth + Live Email OTP<br/>(/api/auth/sync-profile)"]
    Guard --> KYC["Cashfree Verification Suite<br/>(/api/kyc/aadhaar/* & /api/kyc/pan)"]
    Guard --> Pay["Razorpay Escrow + HMAC Webhook<br/>(/api/payments/razorpay/*)"]
    Guard --> AI["Google Gemini 2.5 Flash<br/>(/api/ai/studio)"]
    Guard --> Mail["Nodemailer Gmail + Resend<br/>(/api/notifications/email)"]
    Guard --> Cast["Casting & Applications<br/>(/api/castings & /api/applications)"]

    Auth --> DB[("Supabase PostgreSQL<br/>Prisma ORM v6")]
    KYC --> DB
    Pay --> DB
    Cast --> DB
```

---

## 🔌 Live Integrations

| System | Technology | Real Capabilities Implemented |
| :--- | :--- | :--- |
| **Identity & Auth** | **Supabase Auth** | Email/Password + **Live 6-Digit Email OTP** (`signInWithOtp`), automatic `UserProfile` sync to PostgreSQL. |
| **Aadhaar & PAN KYC** | **Cashfree Verification** | UIDAI Aadhaar OKYC OTP flow + Section 194J PAN verification with **SHA-256 certificate hashing** stored in `KycVerification`. |
| **Escrow & Webhooks** | **Razorpay SDK + Checkout** | Live INR Order generation, Razorpay Checkout modal, **HMAC-SHA256 payment & webhook verification** (`EscrowTransaction`). |
| **Generative Cinema AI** | **Google Gemini 2.5 Flash** | Live **Script Dialogue Punch-Up (#101)**, **CBFC Censor Cut Analyzer (#115)**, and **20 Enterprise Studio Audits (#116–#135)**. |
| **Callback Emails** | **Nodemailer + Resend** | Dual-provider HTML audition callback invitations (#114) using Gmail SMTP with automatic Resend fallback. |
| **Production Hardening** | **API Guard + Telemetry** | Sliding-window IP rate limiting (`429`), live DB health (`/api/health`), and real-time row telemetry (`/api/studio/stats`). |

---

## 🎬 108-Tool Studio Director Suite

Press **`⌘K` / `Ctrl+K`** anywhere in `/casting-calls` to launch any of the **108 Studio Tools** across **23 Modules**:

<details>
<summary><b>📂 Modules 3–14 — Pre-Production, Casting, Guild Contracts, Script Room & ICVFX (Click to expand)</b></summary>

- **Pre-Production & Packaging (Modules 3–4):** Pitchbook Generator, Role Breakdowns, Project Codename Vault, DRM Watermarked Sides, Shooting Schedule, CINTAA Remuneration Escrow.
- **Casting & Callback Suite (Modules 5–7):** Kanban Pipeline, Director Ratings, Ensemble Chemistry, Diversity Analytics, Virtual Callback Room, Live Teleprompter, Venue Geofencing, Emergency SOS, Availability Calendar, Spotlight Arena.
- **Legal, AI Studio & Post (Modules 8–11):** Contract Generator, Call Sheets, Minor Work Permits, Residuals Calculator, Virtual Look Test, Dialect Coach, Stunt Safety, Script Versioning, Table Read, VFX Shot Tracker.
- **On-Set, ICVFX & Theatrical (Modules 12–14):** LED Volume Calibration, Continuity Logs, Theatrical Distribution & Box Office Suite.

</details>

<details>
<summary><b>📂 Modules 15–20 — Dolby Atmos, Global Tax, Anti-Piracy, IP Vault & Box Office AI (Click to expand)</b></summary>

- **Modules 15–17:** Dolby Atmos Cue Sheets, ATA Carnet Gear Customs, Foreign Crew Visas, Multi-Language Subtitle QC, Film Completion Guarantor Bond, Zero-Trust Forensic Screener Vault, 4K/8K Archival Film Restoration, Transmedia Franchise Canon.
- **Module 18:** Cryptographic PKI eSign (#98), DIT Camera Mag `xxHash64` Offload (#99), Global Territory Revenue Waterfall (#100), **Live Gemini AI Script Dialogue Punch-Up (#101)**.
- **Module 19:** NeRF & 3D Gaussian Virtual Location Scout (#102), Intimacy & Stunt Safety Blueprint (#103), Micro-Expression Tension Heatmap (#104), Dynamic OTT Bitrate QC (#105), Ancillary Merchandising & Likeness IP (#106).
- **Module 20:** **WGA & SWA Screenplay Copyright Vault (#107)**, **Deepfake & Voice Clone Defamation Shield (#108)**, **Regional Lip-Sync Dubbing Studio (#109)**, **DGCA Drone & Aerial Pyro Radar (#110)**, **Music Cue Sheet & IPRS Royalty Engine (#111)**, **Predictive Box Office Footfall Heatmap (#112)**.

</details>

<details open>
<summary><b>🔥 Modules 21–25 — Self-Tape AI, Live Callbacks, CBFC 2024 & 20 Enterprise Cinema Tools (#113–#135)</b></summary>

| Module | Features | Highlights |
| :--- | :--- | :--- |
| **Module 21** | `#113` – `#115` | **AI Self-Tape Framing & LUFS Auditor**, **Live Callback Email Dispatcher (Resend/Nodemailer)**, **Gemini AI CBFC Censor Pre-Certification** |
| **Module 22** | `#116` – `#120` | **Optics & Grip:** Anamorphic Bokeh Simulator, DMX SkyPanel Load Planner, Bolt Arm Path Validator, Rain/Fog SFX Continuity, Steadicam Load Ledger |
| **Module 23** | `#121` – `#125` | **Art, Wardrobe & Armory:** Period Costume Lookbook, Prosthetics Allergy Safety, Hero Props RFID & Armorer Custody, Set Structural Load Audit, Brand E&O Matrix |
| **Module 24** | `#126` – `#130` | **OTT & Festivals:** Cannes/TIFF/IFFI Premiere Planner, Netflix/Prime IMF QC Validator, In-Flight (IFE) Edit Spec, SVOD Holdback Calendar, International Remake Valuation |
| **Module 25** | `#131` – `#135` | **ESG & Crew Welfare:** Carbon Footprint & Zero-Plastic ESG Tracker, Cast/Weather Insurance Bond, 12-Hour Crew Turnaround Monitor, ASI Heritage Permits, Residual Audit |

</details>

---

## 🗄️ Database Schema & API Reference

### **PostgreSQL Models (`prisma/schema.prisma`)**
- `UserProfile` — Talent, Casting Director, Guardian & Studio Admin profiles
- `KycVerification` — Aadhaar OKYC & PAN verification logs with SHA-256 hashes
- `EscrowTransaction` — Razorpay Order/Payment IDs, TDS 194J math & lock status
- `CastingCall` — Live persistent casting calls posted via `+ POST LIVE CASTING CALL`
- `CastingApplication` — Performer submissions & callback statuses

### **13 Live API Endpoints (`src/app/api/`)**

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Supabase, Razorpay, Cashfree, Resend & Gemini status |
| `GET` | `/api/studio/stats` | Live PostgreSQL table counts & locked escrow INR total |
| `POST` | `/api/auth/sync-profile` | Upserts authenticated user into `UserProfile` |
| `POST` | `/api/kyc/aadhaar/otp` & `verify` | Cashfree Aadhaar OKYC OTP dispatch & SHA-256 verification |
| `POST` | `/api/kyc/pan` | Cashfree PAN verification + Postgres persistence |
| `POST` | `/api/payments/razorpay/order`, `verify`, `webhook` | Razorpay Escrow Orders, HMAC verification & webhook sync |
| `POST` | `/api/notifications/email` | Rate-limited Nodemailer Gmail SMTP + Resend email alerts |
| `POST` | `/api/ai/studio` | Rate-limited Gemini 2.5 Flash AI studio intelligence |
| `GET/POST` | `/api/castings` & `/api/applications` | Persistent casting calls & performer applications |

---

## ⚡ Quick Start & Verification

```bash
# 1. Install packages
npm install

# 2. Configure .env.local from .env.example
cp .env.example .env.local

# 3. Push Prisma schema & generate client
npx prisma generate
npx prisma db push

# 4. Run development server
npm run dev
```

### **Automated Quality Gates**
```bash
npm run verify:suite   # ✓ Verifies 13/13 API routes & 5/5 Prisma models
npx tsc --noEmit       # ✓ Strict TypeScript check (0 errors)
npm run build          # ✓ Production Next.js 16 Turbopack build (24/24 routes)
```

---

## 🤝 Contributors

<a href="https://github.com/jadhavshivam27-lgtm"><img src="https://img.shields.io/badge/Shivam_Jadhav-Co--Founder_%26_Lead_Architect-d4af61?style=for-the-badge&logo=github" alt="Shivam Jadhav" /></a>&nbsp;&nbsp;<a href="https://github.com/phanishree2005"><img src="https://img.shields.io/badge/Phanishree_N-Co--Founder_%26_Full--Stack_Lead-34d399?style=for-the-badge&logo=github" alt="Phanishree N" /></a>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:d4af61,50:18140c,100:040406&height=90&section=footer" width="100%" alt="Rangmanch Footer" />
