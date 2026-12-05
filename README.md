<div align="center">

# 🎬 RANGMANCH
### *India's Verified Cinema Casting, Escrow & Production Operating System*

[![Next.js](https://img.shields.io/badge/Next.js-16.4_Turbopack-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth_%26_Postgres-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM_v6-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Razorpay](https://img.shields.io/badge/Razorpay-Escrow_%26_HMAC-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_2.5_Flash-Studio_AI-8E75B2?style=for-the-badge&logo=google-gemini&logoColor=white)](https://ai.google.dev/)

**108 Studio Director Tools • 23 Production Modules (3–25) • 13 Live Backend APIs • 5 PostgreSQL Models**

</div>

---

## ✨ What Is Rangmanch?

**Rangmanch** is a full-stack, cinema-grade casting and film production platform built specifically for the **Indian entertainment ecosystem** — spanning Bollywood, South Indian cinema (Tamil, Telugu, Malayalam, Kannada), regional films, OTT originals, theatre, and commercials.

Designed with an **Obsidian & Cinema Gold (`#D4AF61`)** aesthetic, Rangmanch protects actors from casting fraud, secures performer remuneration in statutory **CINTAA / Section 194J Escrow**, watermarks confidential script sides, and equips Casting Directors and Producers with **108 integrated studio tools**.

---

## 🚀 Core Pillars & Live Integrations

| Pillar | Powered By | What It Does |
|---|---|---|
| **Authentication & Profiles** | **Supabase Auth + Prisma** | Password login, **Live Email OTP** (`signInWithOtp`), and automatic profile sync to PostgreSQL (`UserProfile`). |
| **Indian Identity & Tax KYC** | **Cashfree Verification Suite** | Live Aadhaar OKYC OTP & PAN verification (Section 194J TDS) persisted with SHA-256 hashes in `KycVerification`. |
| **Performer Escrow & Payouts** | **Razorpay + HMAC Webhook** | Real Razorpay Order creation, Checkout modal, HMAC-SHA256 signature verification, and automated webhook status sync in `EscrowTransaction`. |
| **Studio AI Intelligence** | **Google Gemini 2.5 Flash** | Live AI Script Dialogue Punch-Up (#101), CBFC Censor Pre-Certification Scan (#115), and 20 Enterprise Studio Audits (#116–#135). |
| **Casting & Callback Emails** | **Nodemailer (Gmail) + Resend** | Dual-engine HTML email dispatcher for audition callbacks (#114) and studio alerts, protected by sliding-window rate-limiting (`apiGuard`). |
| **Universal Quick Launcher** | **Command+K (`⌘K` / `Ctrl+K`)** | Instant spotlight search across all **108 Studio Tools** from anywhere in the Director Suite. |

---

## 🎞️ The 108-Tool Studio Director Suite (Modules 3–25)

- **Modules 3–9 — Pre-Production, Casting & Guild Legal:** Pitchbooks, Role Breakdowns, Codename Vault, DRM Watermarked Sides, CINTAA Remuneration Escrow, Kanban Audition Pipeline, Ensemble Chemistry, Teleprompter, Availability Calendar, Contract Generator.
- **Modules 10–14 — Script Room, ICVFX, On-Set & Theatrical:** Script Versioning, Table Reads, VFX Shot Tracker, DIT Camera Mag Offload (`xxHash64`), ICVFX LED Volume Calibration, Continuity & Stunt Safety.
- **Modules 15–18 — Atmos Sound, Global Tax, Security & Waterfall:** Dolby Atmos Cue Sheets, ATA Carnet Customs, Foreign Crew Visas, Zero-Trust Forensic Screener Vault, Cryptographic PKI eSign, Global Territory Revenue Waterfall, **Gemini AI Script Dialogue Punch-Up (#101)**.
- **Modules 19–20 — Virtual Production, IP Shield & Box Office:** NeRF/Gaussian Location Scout, Intimacy & Stunt Safety, OTT Bitrate QC, **WGA/SWA Screenplay Copyright Vault (#107)**, **Deepfake Voice Clone Shield (#108)**, **Regional Lip-Sync Dubbing (#109)**, **DGCA Drone & Pyro Radar (#110)**, **IPRS Music Cue Sheet (#111)**, **Box Office Footfall Predictor (#112)**.
- **Module 21 — Self-Tape AI, Live Callbacks & CBFC Compliance (#113–#115):**
  - `#113` AI Self-Tape Framing, Eye-Line & ITU-R BS.1770 Audio Auditor
  - `#114` Live Audition Callback & Shortlist Email Dispatcher (Resend / Nodemailer)
  - `#115` CBFC Censor Board Pre-Certification & Cut Analyzer (Gemini AI + 2024 Rules)
- **Modules 22–25 — 20 Enterprise Cinema Tools (#116–#135):**
  - **Module 22:** Anamorphic Bokeh Simulator, DMX SkyPanel Load Planner, Bolt Arm Path Validator, Atmospheric SFX Continuity, Steadicam/Gimbal Load Ledger.
  - **Module 23:** Period Costume Lookbook, Prosthetics Allergy Safety, Hero Props RFID & Armorer Custody, Set Structural Load Audit, Brand Placement & E&O Clearance.
  - **Module 24:** Cannes/TIFF/IFFI Premiere Planner, Netflix/Prime IMF QC Validator, In-Flight (IFE) Edit Spec, Satellite/SVOD Windowing Calendar, International Remake Valuation.
  - **Module 25:** Carbon Footprint & Zero-Plastic ESG Tracker, Cast/Weather Insurance Bond, 12-Hour Crew Turnaround Monitor, ASI Heritage Location Permits, Post-Wrap Residual Audit.

---

## 🗄️ Database & Live API Architecture

### **Prisma PostgreSQL Models (`prisma/schema.prisma`)**
1. `UserProfile` — Authenticated talent, casting directors, guardians, and studio admins
2. `KycVerification` — Aadhaar & PAN verifications with masked IDs and SHA-256 certificate hashes
3. `EscrowTransaction` — Razorpay order IDs, payment IDs, TDS 194J splits, and escrow lock status
4. `CastingCall` — Persistent studio casting calls published via `+ POST LIVE CASTING CALL`
5. `CastingApplication` — Talent submissions linked to casting calls

### **13 Live Next.js App Router API Endpoints (`src/app/api/`)**
- `GET  /api/health` — Live configuration & Supabase reachability check
- `GET  /api/studio/stats` — Real-time PostgreSQL record counts & locked escrow volume
- `POST /api/auth/sync-profile` — Upserts authenticated profiles into `UserProfile`
- `POST /api/kyc/aadhaar/otp` & `/api/kyc/aadhaar/verify` — Cashfree Aadhaar OKYC flow
- `POST /api/kyc/pan` — Cashfree PAN verification + Postgres persistence
- `POST /api/payments/razorpay/order`, `/verify`, & `/webhook` — Razorpay Escrow Orders + HMAC-SHA256 verification
- `POST /api/notifications/email` — Rate-limited Nodemailer Gmail SMTP + Resend fallback
- `POST /api/ai/studio` — Rate-limited Google Gemini 2.5 Flash studio intelligence
- `GET/POST /api/castings` & `/api/applications` — Persistent casting calls & submissions

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Add your Supabase, Razorpay, Cashfree, Gemini, and Resend/SMTP keys

# 3. Sync Prisma schema to PostgreSQL
npx prisma generate
npx prisma db push

# 4. Run development server
npm run dev
```

### **Verification Commands**
```bash
npm run verify:suite   # Verifies all 13 API routes & 5 Prisma models
npx tsc --noEmit       # Strict TypeScript check (0 errors)
npm run build          # Production Next.js 16 Turbopack build (24 routes)
```

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.4 (App Router + Turbopack), React 19, TypeScript 5
- **Database & Auth:** Supabase (Auth + PostgreSQL), Prisma ORM v6
- **Payments & KYC:** Razorpay Node SDK + Checkout, Cashfree Verification Suite
- **AI & Comms:** Google Gemini 2.5 Flash REST API, Nodemailer, Resend
- **UI & State:** Tailwind CSS v4, Radix UI Primitives, Zustand, Framer Motion, Lucide Icons

---

<div align="center">
  <sub>Built with precision for Indian Cinema • Verified Identities • Statutory Escrow • Zero Audition Fees</sub>
</div>
