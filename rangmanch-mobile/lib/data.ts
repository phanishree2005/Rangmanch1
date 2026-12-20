import type { ImageSourcePropType } from "react-native";
import { SYNCED_IMAGES } from "./syncedAssets";

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

export interface MobileCastingCall {
  id: string;
  title: string;
  project: string;
  projectType: "feature_film" | "web_series" | "theatre" | "short_film" | "commercial" | "other";
  studio: string;
  location: string;
  roleType: string;
  budget: string;
  language: string;
  deadline: string;
  escrowVerified: boolean;
  poster: ImageSourcePropType;
  description: string;
}

export interface MobileTalent {
  id: string;
  name: string;
  city: string;
  languages: string;
  specialty: string;
  experience: string;
  kycVerified: boolean;
  cintaaId: string;
  matchScore: number;
  accent: string;
  photo: ImageSourcePropType;
}

export interface MobileStudioTool {
  id: number;
  module: number;
  title: string;
  category: string;
  badge: string;
  accent: string;
  description: string;
}

// Exact match to DEMO_CASTING_CALLS in rangmanch/src/lib/data.ts
export const MOBILE_CASTING_CALLS: MobileCastingCall[] = [
  {
    id: "cc-1",
    title: "Lead & Supporting Roles — 'Antim Prahar' (Feature Film)",
    project: "Antim Prahar",
    projectType: "feature_film",
    studio: "Starlight Casting Co.",
    location: "Mumbai / Kashmir",
    roleType: "Feature Film",
    budget: "₹18L – ₹35L",
    language: "Hindi • Urdu • English",
    deadline: "2026-12-30",
    escrowVerified: true,
    poster: SYNCED_IMAGES.antimPrahar,
    description:
      "Theatrical thriller feature production with CINTAA-verified remuneration escrow and DRM-watermarked character sides.",
  },
  {
    id: "cc-2",
    title: "Ensemble Cast — 'Uncharted Waters' (Web Series, OTT)",
    project: "Uncharted Waters",
    projectType: "web_series",
    studio: "Spectrum Productions",
    location: "Kochi / Mumbai",
    roleType: "OTT Web Series",
    budget: "₹12L – ₹28L",
    language: "Hindi • Malayalam • English",
    deadline: "2027-01-10",
    escrowVerified: true,
    poster: SYNCED_IMAGES.unchartedWaters,
    description:
      "8-episode OTT maritime mystery series seeking versatile ensemble leads with strong subtext and table-read command.",
  },
  {
    id: "cc-3",
    title: "Stage Actors — 'Manto Ki Duniya' (Theatre Production)",
    project: "Manto Ki Duniya",
    projectType: "theatre",
    studio: "Resonance Theatre Group",
    location: "Mumbai (Prithvi Stage)",
    roleType: "Theatre",
    budget: "₹2.5L – ₹6L",
    language: "Hindi • Urdu",
    deadline: "2027-01-18",
    escrowVerified: true,
    poster: SYNCED_IMAGES.mantoKiDuniya,
    description:
      "Acclaimed repertory stage drama seeking classical Urdu-Hindi voice projection and live auditorium presence.",
  },
  {
    id: "cc-4",
    title: "Voice Artists — Animated Series (OTT)",
    project: "Animated Series (OTT)",
    projectType: "other",
    studio: "NovaCast India",
    location: "Hyderabad / Remote",
    roleType: "Voice / Dubbing",
    budget: "₹4L – ₹9L",
    language: "Hindi • Tamil • Telugu",
    deadline: "2027-01-22",
    escrowVerified: true,
    poster: SYNCED_IMAGES.voiceArtists,
    description:
      "Pan-Indian animated OTT anthology requiring expressive multilingual character voiceover and dubbing mastery.",
  },
  {
    id: "cc-5",
    title: "Female Lead — 'Noor' (Regional Hindi Short Film)",
    project: "Noor",
    projectType: "short_film",
    studio: "Spectrum Productions",
    location: "Varanasi / Lucknow",
    roleType: "Short Film",
    budget: "₹1.8L – ₹4L",
    language: "Hindi • Awadhi",
    deadline: "2027-01-28",
    escrowVerified: true,
    poster: SYNCED_IMAGES.noorShortFilm,
    description:
      "Festival-bound independent short film exploring regional nuance and restrained emotional storytelling.",
  },
  {
    id: "cc-6",
    title: "Male Lead — 'Kal Ka Khiladi' (TV Commercial)",
    project: "Kal Ka Khiladi",
    projectType: "commercial",
    studio: "Starlight Casting Co.",
    location: "Mumbai / Delhi NCR",
    roleType: "Commercial",
    budget: "₹3L – ₹7.5L",
    language: "Hindi • English",
    deadline: "2027-02-05",
    escrowVerified: true,
    poster: SYNCED_IMAGES.kalKaKhiladi,
    description:
      "National broadcast TVC campaign seeking athletic, charismatic lead with crisp comic timing.",
  },
];

// Exact match to PERFORMERS in rangmanch/src/app/talent/page.tsx (Protected Performers Preserved)
export const MOBILE_TALENT_DIRECTORY: MobileTalent[] = [
  {
    id: "t-1",
    name: "Shivam Jadhav",
    city: "Mumbai, Maharashtra",
    languages: "Hindi, English, Marathi",
    specialty: "Screen Acting • Method Acting • Action / Stunts",
    experience: "Lead Performer • Feature & OTT Ready • CINTAA Verified",
    kycVerified: true,
    cintaaId: "CINTAA-10101",
    matchScore: 99,
    accent: "#d4af61",
    photo: SYNCED_IMAGES.shivam,
  },
  {
    id: "t-2",
    name: "Ananya Sharma",
    city: "Mumbai, Maharashtra",
    languages: "Hindi, English, Marathi",
    specialty: "Classical Dance • Method Acting • Bharatanatyam",
    experience: "4 Films • 2 OTT Leads • FTII Trained",
    kycVerified: true,
    cintaaId: "CINTAA-88412",
    matchScore: 97,
    accent: "#818cf8",
    photo: SYNCED_IMAGES.ananya,
  },
  {
    id: "t-3",
    name: "Rohan Kapoor",
    city: "Delhi, Delhi NCR",
    languages: "Hindi, English, Punjabi, Urdu",
    specialty: "Stage Monologue • Theatre Acting • Live Anchoring",
    experience: "Auditorium Soloist • Live Stage • CINTAA Certified",
    kycVerified: true,
    cintaaId: "CINTAA-74109",
    matchScore: 95,
    accent: "#ef4444",
    photo: SYNCED_IMAGES.rohan,
  },
  {
    id: "t-4",
    name: "Meera Nair",
    city: "Kochi, Kerala",
    languages: "Malayalam, Tamil, Hindi, English",
    specialty: "Kathakali • Mohiniyattam • Contemporary Dance",
    experience: "State Award Nom. • 6 Films • Dance Virtuoso",
    kycVerified: true,
    cintaaId: "AMMA-39201",
    matchScore: 98,
    accent: "#34d399",
    photo: SYNCED_IMAGES.meera,
  },
];

export const MOBILE_STUDIO_TOOLS: MobileStudioTool[] = [
  {
    id: 101,
    module: 18,
    title: "Gemini AI Script Dialogue Punch-Up",
    category: "Script Room",
    badge: "FEATURE 101",
    accent: "#d4af61",
    description: "Rewrites literal dialogue into high-subtext cinema tension via Gemini 2.5 Flash.",
  },
  {
    id: 107,
    module: 20,
    title: "SWA & WGA Screenplay Copyright Vault",
    category: "Copyright",
    badge: "FEATURE 107",
    accent: "#d4af61",
    description: "SHA-256 scene timestamping & immutable proof-of-origin certificates.",
  },
  {
    id: 108,
    module: 20,
    title: "Deepfake & Voice Clone Shield",
    category: "Anti-Fraud",
    badge: "FEATURE 108",
    accent: "#fb7185",
    description: "MFCC biometric voiceprint protection & IT Act Sec 79 takedowns.",
  },
  {
    id: 109,
    module: 20,
    title: "Regional AI Lip-Sync & Dub Studio",
    category: "Localization",
    badge: "FEATURE 109",
    accent: "#34d399",
    description: "Tamil, Telugu, Malayalam & Kannada phoneme-to-viseme dubbing.",
  },
  {
    id: 112,
    module: 20,
    title: "Box Office Footfall & Weekend Predictor",
    category: "Theatrical",
    badge: "FEATURE 112",
    accent: "#60a5fa",
    description: "Simulates opening-day multiplex vs. single-screen circuit gross.",
  },
  {
    id: 113,
    module: 21,
    title: "AI Self-Tape Framing & LUFS Auditor",
    category: "Audition Lab",
    badge: "FEATURE 113",
    accent: "#d4af61",
    description: "Checks camera headroom, eye-line angle, and -14 LUFS audio clarity.",
  },
  {
    id: 114,
    module: 21,
    title: "Live Callback Email Dispatcher",
    category: "Callbacks",
    badge: "FEATURE 114",
    accent: "#34d399",
    description: "Sends real HTML audition callbacks via Resend & Nodemailer Gmail.",
  },
  {
    id: 115,
    module: 21,
    title: "CBFC Censor Board Pre-Certification",
    category: "Censor & Legal",
    badge: "FEATURE 115",
    accent: "#60a5fa",
    description: "Gemini AI scan against CBFC 2024 U / UA 16+ / A guidelines.",
  },
];
