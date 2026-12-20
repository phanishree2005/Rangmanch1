export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

export interface MobileCastingCall {
  id: string;
  title: string;
  project: string;
  studio: string;
  location: string;
  roleType: string;
  budget: string;
  language: string;
  deadline: string;
  escrowVerified: boolean;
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

export const MOBILE_CASTING_CALLS: MobileCastingCall[] = [
  {
    id: "cc-1",
    title: "Meera Deshmukh (Lead Analyst)",
    project: "Antim Prahar",
    studio: "Dharma & Rangmanch Originals",
    location: "Mumbai / Kashmir",
    roleType: "Lead Female (24–32)",
    budget: "₹28L – ₹45L",
    language: "Hindi • Urdu • English",
    deadline: "2026-12-30",
    escrowVerified: true,
    description:
      "Sharp, emotionally restrained intelligence operative caught in a high-stakes border standoff. Requires crisp Urdu-Hindi diction.",
  },
  {
    id: "cc-2",
    title: "Inspector Vikramaditya",
    project: "Operation Malabar",
    studio: "Prithviraj Cinema Collective",
    location: "Kochi / Chennai",
    roleType: "Lead Male (30–40)",
    budget: "₹35L – ₹55L",
    language: "Malayalam • Tamil • Hindi",
    deadline: "2027-01-10",
    escrowVerified: true,
    description:
      "Intensity-driven coastal crime thriller lead. Stunt coordination & underwater sequence readiness required.",
  },
  {
    id: "cc-3",
    title: "Tara (Classical Vocalist)",
    project: "Kalaa — The Rhythm",
    studio: "Excel Pan-India",
    location: "Varanasi / Mumbai",
    roleType: "Supporting Lead (20–27)",
    budget: "₹12L – ₹18L",
    language: "Hindi • Sanskrit • Bengali",
    deadline: "2027-01-18",
    escrowVerified: true,
    description:
      "Hindustani classical prodigy navigating fame and artistic integrity. Live vocal lip-sync proficiency preferred.",
  },
  {
    id: "cc-4",
    title: "Col. Vikram Roy",
    project: "Sacred Shadows (Season 2)",
    studio: "OTT Prime Originals",
    location: "New Delhi / Ladakh",
    roleType: "Antagonist (48–60)",
    budget: "₹40L – ₹65L",
    language: "Hindi • English",
    deadline: "2027-01-25",
    escrowVerified: true,
    description:
      "Calculating intelligence director with quiet authority. Requires strong subtext and table-read command.",
  },
];

export const MOBILE_TALENT_DIRECTORY: MobileTalent[] = [
  {
    id: "tl-1",
    name: "Ananya Sharma",
    city: "Mumbai, MH",
    languages: "Hindi, English, Marathi",
    specialty: "Dramatic Lead • Classical Dance",
    experience: "6 Features • 3 OTT Series",
    kycVerified: true,
    cintaaId: "CINTAA-88412",
    matchScore: 97,
  },
  {
    id: "tl-2",
    name: "Kabir Mehta",
    city: "New Delhi / Mumbai",
    languages: "Hindi, Punjabi, Urdu",
    specialty: "Action / Thriller • Martial Arts",
    experience: "9 Features • 42 Commercials",
    kycVerified: true,
    cintaaId: "CINTAA-74109",
    matchScore: 95,
  },
  {
    id: "tl-3",
    name: "Meera Nair",
    city: "Kochi / Chennai",
    languages: "Malayalam, Tamil, Hindi, Telugu",
    specialty: "Pan-Indian Method • Dubbing Artist",
    experience: "11 Features • National Award Nom.",
    kycVerified: true,
    cintaaId: "AMMA-39201",
    matchScore: 98,
  },
  {
    id: "tl-4",
    name: "Aarav Deshmukh",
    city: "Pune / Mumbai",
    languages: "Marathi, Hindi, English",
    specialty: "Character / Theatre • Dialect Coach",
    experience: "14 Theatre Productions • 4 Films",
    kycVerified: true,
    cintaaId: "CINTAA-91044",
    matchScore: 92,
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
  {
    id: 127,
    module: 24,
    title: "Netflix / Prime IMF QC Validator",
    category: "OTT Delivery",
    badge: "FEATURE 127",
    accent: "#34d399",
    description: "Checks 4K HDR10, Atmos 5.1.4 & PSE Harding flash compliance.",
  },
  {
    id: 131,
    module: 25,
    title: "Zero-Plastic Film Set ESG Tracker",
    category: "Green Cinema",
    badge: "FEATURE 131",
    accent: "#34d399",
    description: "Tracks BESS battery generators & tCO2e carbon reduction on set.",
  },
  {
    id: 133,
    module: 25,
    title: "12-Hour Crew Turnaround Monitor",
    category: "Crew Welfare",
    badge: "FEATURE 133",
    accent: "#60a5fa",
    description: "Enforces FWICE & CINTAA 12-hour rest intervals between wraps.",
  },
  {
    id: 135,
    module: 25,
    title: "Post-Wrap Residual & TDS Audit",
    category: "Residuals",
    badge: "FEATURE 135",
    accent: "#a78bfa",
    description: "Reconciles quarterly OTT royalties and Form 16A Section 194J TDS.",
  },
];
