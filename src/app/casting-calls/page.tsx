"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PitchbookModal from "@/components/PitchbookModal";
import CallbackDispatcherModal from "@/components/CallbackDispatcherModal";
import ArchivalTalentModal from "@/components/ArchivalTalentModal";
import RoleBreakdownModal from "@/components/RoleBreakdownModal";
import ProjectCodenameModal from "@/components/ProjectCodenameModal";
import ScriptSidesEncryptionModal from "@/components/ScriptSidesEncryptionModal";
import ShootingScheduleModal from "@/components/ShootingScheduleModal";
import RemunerationEscrowModal from "@/components/RemunerationEscrowModal";
import KanbanPipelineModal from "@/components/KanbanPipelineModal";
import DirectorRatingModal from "@/components/DirectorRatingModal";
import BatchFeedbackModal from "@/components/BatchFeedbackModal";
import EnsembleChemistryModal from "@/components/EnsembleChemistryModal";
import DiversityAnalyticsModal from "@/components/DiversityAnalyticsModal";
import VirtualCallbackRoomModal from "@/components/VirtualCallbackRoomModal";
import WaitingLobbyModal from "@/components/WaitingLobbyModal";
import LiveTeleprompterModal from "@/components/LiveTeleprompterModal";
import VenueGeofencingModal from "@/components/VenueGeofencingModal";
import EmergencySOSModal from "@/components/EmergencySOSModal";
import ProfileReadinessModal from "@/components/ProfileReadinessModal";
import RoleRecommendationModal from "@/components/RoleRecommendationModal";
import AvailabilityCalendarModal from "@/components/AvailabilityCalendarModal";
import WhatsAppAuditionBotModal from "@/components/WhatsAppAuditionBotModal";
import SpotlightArenaModal from "@/components/SpotlightArenaModal";
import VoiceoverDubbingModal from "@/components/VoiceoverDubbingModal";
import ContractGeneratorModal from "@/components/ContractGeneratorModal";
import CallSheetModal from "@/components/CallSheetModal";
import ExpenseReimbursementModal from "@/components/ExpenseReimbursementModal";
import MinorWorkPermitModal from "@/components/MinorWorkPermitModal";
import ResidualsCalculatorModal from "@/components/ResidualsCalculatorModal";
import VirtualLookTestModal from "@/components/VirtualLookTestModal";
import IntimacyProtocolModal from "@/components/IntimacyProtocolModal";
import DialectCoachModal from "@/components/DialectCoachModal";
import StuntSafetyModal from "@/components/StuntSafetyModal";
import StarPowerAnalyticsModal from "@/components/StarPowerAnalyticsModal";
import ScriptVersioningModal from "@/components/ScriptVersioningModal";
import DialogueTableReadModal from "@/components/DialogueTableReadModal";
import CharacterArcModal from "@/components/CharacterArcModal";
import ScriptBreakdownModal from "@/components/ScriptBreakdownModal";
import MusicCueSheetModal from "@/components/MusicCueSheetModal";
import VfxTrackingModal from "@/components/VfxTrackingModal";
import ColorGradeLutModal from "@/components/ColorGradeLutModal";
import AdrStudioModal from "@/components/AdrStudioModal";
import CensorComplianceModal from "@/components/CensorComplianceModal";
import ScreeningRoomModal from "@/components/ScreeningRoomModal";
import IcvfxStageModal from "@/components/IcvfxStageModal";
import DitLiveGradeModal from "@/components/DitLiveGradeModal";
import DcpPackagingModal from "@/components/DcpPackagingModal";
import OttLicensingModal from "@/components/OttLicensingModal";
import BoxOfficeTrackerModal from "@/components/BoxOfficeTrackerModal";
import TheatricalCampaignModal from "@/components/TheatricalCampaignModal";
import FilmFestivalManagerModal from "@/components/FilmFestivalManagerModal";
import BulkCrowdCastingModal from "@/components/BulkCrowdCastingModal";
import WardrobeContinuityModal from "@/components/WardrobeContinuityModal";
import DailyWrapPayrollModal from "@/components/DailyWrapPayrollModal";
import MinorWelfareModal from "@/components/MinorWelfareModal";
import SpecialtyStuntRosterModal from "@/components/SpecialtyStuntRosterModal";
import AuditionApplyModal from "@/components/AuditionApplyModal";
import OrchestralScoreModal from "@/components/OrchestralScoreModal";
import DolbyAtmosSpatialModal from "@/components/DolbyAtmosSpatialModal";
import SoundtrackLicensingModal from "@/components/SoundtrackLicensingModal";
import VocalTimbreMatcherModal from "@/components/VocalTimbreMatcherModal";
import FoleyAmbisonicsModal from "@/components/FoleyAmbisonicsModal";
import TaxRebateCalculatorModal from "@/components/TaxRebateCalculatorModal";
import AtaCarnetLogisticsModal from "@/components/AtaCarnetLogisticsModal";
import ForeignCrewVisaModal from "@/components/ForeignCrewVisaModal";
import SubtitleDubQcModal from "@/components/SubtitleDubQcModal";
import FilmMarketSalesModal from "@/components/FilmMarketSalesModal";
import CompletionGuarantorModal from "@/components/CompletionGuarantorModal";
import ForensicScreenerModal from "@/components/ForensicScreenerModal";
import FilmRestorationModal from "@/components/FilmRestorationModal";
import FranchiseCanonModal from "@/components/FranchiseCanonModal";
import CryptographicEsignModal from "@/components/CryptographicEsignModal";
import CameraMediaOffloadModal from "@/components/CameraMediaOffloadModal";
import GlobalTerritoryWaterfallModal from "@/components/GlobalTerritoryWaterfallModal";
import ScriptDialoguePunchUpModal from "@/components/ScriptDialoguePunchUpModal";
import CommandKModal from "@/components/CommandKModal";
import NerfGaussianLocationScoutModal from "@/components/NerfGaussianLocationScoutModal";
import IntimacyStuntChoreographyModal from "@/components/IntimacyStuntChoreographyModal";
import MicroExpressionSentimentModal from "@/components/MicroExpressionSentimentModal";
import OttColorStreamQcModal from "@/components/OttColorStreamQcModal";
import AncillaryMerchandisingHubModal from "@/components/AncillaryMerchandisingHubModal";
import ScreenplayCopyrightVaultModal from "@/components/ScreenplayCopyrightVaultModal";
import DeepfakeVoiceCloneShieldModal from "@/components/DeepfakeVoiceCloneShieldModal";
import RegionalLipSyncDubStudioModal from "@/components/RegionalLipSyncDubStudioModal";
import DroneAerialPyroClearanceModal from "@/components/DroneAerialPyroClearanceModal";
import MusicCueSheetIprsModal from "@/components/MusicCueSheetIprsModal";
import BoxOfficeFootfallPredictorModal from "@/components/BoxOfficeFootfallPredictorModal";
import SelfTapeVideoAuditModal from "@/components/SelfTapeVideoAuditModal";
import LiveCallbackDispatcherModal from "@/components/LiveCallbackDispatcherModal";
import CbfcCensorComplianceModal from "@/components/CbfcCensorComplianceModal";
import EnterpriseCinemaSuiteModal from "@/components/EnterpriseCinemaSuiteModal";
import PostCastingCallModal from "@/components/PostCastingCallModal";
import { ENTERPRISE_FEATURES_116_TO_135, type EnterpriseFeatureSpec } from "@/lib/enterpriseFeatures";
import {
  Camera,
  Landmark,
  Globe2,
  Volume2,
  Languages,
  Eye,
  UserCheck,
  Briefcase,
  HeartHandshake,
  Search,
  MapPin,
  Clock,
  Shield,
  ArrowRight,
  Star,
  Film,
  Tv,
  Music,
  Megaphone,
  Trophy,
  ChevronDown,
  BadgeCheck,
  FileText,
  Calendar,
  Archive,
  Users,
  Lock,
  ShieldCheck,
  CreditCard,
  Kanban,
  Send,
  Mail,
  PieChart,
  Video,
  PhoneCall,
  Sliders,
  Sparkles,
  Radio,
  Building,
  ShieldAlert,
  TrendingUp,
  Smartphone,
  Mic,
  Flame,
  FileSignature,
  Receipt,
  Coins,
  BarChart3,
  FileCode2,
  Headphones,
  GitMerge,
  Split,
  Music2,
  Crosshair,
  Palette,
  Mic2,
  Stamp,
  Tv2,
  Layers,
  SlidersHorizontal,
  GitBranch,
  BookOpen,
  Wand2,
  HardDrive,
  Compass,
  Brain,
  ShoppingBag,
  FileCheck2,
  Fingerprint,
  Plane,
  FileSpreadsheet,
  Ticket,
} from "lucide-react";

// ─── Self-contained casting data ─────────────────────────────
const CASTINGS = [
  {
    id: "cc-1",
    title: "Antim Prahar",
    subtitle: "Epic Historical Feature Film",
    type: "feature_film",
    typeLabel: "Feature Film",
    studio: "Starlight Casting Co.",
    director: "Imtiaz Ali",
    location: "Mumbai, Maharashtra",
    language: "Hindi",
    budget: "₹85 Lakh – ₹1.2 Cr",
    deadline: "Nov 14, 2024",
    daysLeft: 21,
    escrow: true,
    verified: true,
    image: "/images/casting-calls/project_antim_prahar.jpg",
    synopsis:
      "A sweeping period drama set in 1857, following a troupe of performers who secretly aid the independence movement through their art.",
    roles: [
      { name: "Neha Sinha — Female Lead", age: "22–28", gender: "Female" },
      { name: "Vikram Rao — Antagonist", age: "35–45", gender: "Male" },
      { name: "Pratibha — Supporting", age: "18–24", gender: "Female" },
    ],
    tags: ["Period Drama", "Action", "Hindustani Classical", "CINTAA"],
    color: "#d4af61",
  },
  {
    id: "cc-2",
    title: "Hollow Nights — Season 2",
    subtitle: "OTT Psychological Thriller Web Series",
    type: "web_series",
    typeLabel: "OTT Series",
    studio: "Spectrum Productions",
    director: "Zoya Akhtar",
    location: "Delhi NCR",
    language: "Hindi / English",
    budget: "₹18–25 Lakh / Episode",
    deadline: "Nov 08, 2024",
    daysLeft: 15,
    escrow: true,
    verified: true,
    image: "/images/casting-calls/project_hollow_nights.jpg",
    synopsis:
      "A forensic psychologist is pulled into a labyrinthine murder conspiracy within Delhi's underground art scene. 8-episode streaming series for Prime Video.",
    roles: [
      { name: "Rohan — Cyber Forensics Lead", age: "28–36", gender: "Male" },
      { name: "Ayesha — Journalist", age: "24–32", gender: "Female" },
    ],
    tags: ["Psychological Thriller", "OTT", "Prime Video", "English Fluency"],
    color: "#818cf8",
  },
  {
    id: "cc-3",
    title: "Tata Motors – 'Ahead'",
    subtitle: "National TV Commercial (60 sec + Digital Cut)",
    type: "commercial",
    typeLabel: "Commercial",
    studio: "NovaCast India × Ogilvy",
    director: "Shakun Batra",
    location: "Mumbai + Lonavala Shoot",
    language: "Hindi",
    budget: "₹3.5–6 Lakh (Usage: 1 Year)",
    deadline: "Oct 30, 2024",
    daysLeft: 6,
    escrow: true,
    verified: true,
    image: "/images/casting-calls/project_tata_motors.jpg",
    synopsis:
      "A modern narrative about an evolving Indian family embracing tomorrow's mobility. Seeking genuine chemistry between lead couple — no prior ad experience required.",
    roles: [
      { name: "Modern Father", age: "30–40", gender: "Male" },
      { name: "Working Mother", age: "28–38", gender: "Female" },
    ],
    tags: ["Corporate TVC", "Lifestyle", "Escrow Protected", "National Broadcast"],
    color: "#34d399",
  },
  {
    id: "cc-4",
    title: "Khwaab Ki Zanjeer",
    subtitle: "Marathi & Hindi Stage Musical Production",
    type: "theatre",
    typeLabel: "Theatre",
    studio: "Resonance Theatre Group",
    director: "Atul Kumar",
    location: "NCPA Mumbai / Prithvi Theatre",
    language: "Hindi / Marathi",
    budget: "₹45,000–₹80,000 / Month",
    deadline: "Nov 22, 2024",
    daysLeft: 29,
    escrow: false,
    verified: true,
    image: "/images/casting-calls/project_manto.jpg",
    synopsis:
      "An original musical exploring themes of partition, love, and displacement across three generations. Requires trained vocalists and movement artists.",
    roles: [
      { name: "Razia — Protagonist (Singer)", age: "20–30", gender: "Female" },
      { name: "Hakim — Patriarch", age: "45–60", gender: "Male" },
      { name: "Ensemble (5 Roles)", age: "18–35", gender: "Any" },
    ],
    tags: ["Musical Theatre", "Classical Singing", "Hindustani Vocals", "NCPA"],
    color: "#f472b6",
  },
  {
    id: "cc-5",
    title: "Neel — Telugu Feature",
    subtitle: "Telugu Pan-India Action Drama",
    type: "feature_film",
    typeLabel: "Feature Film",
    studio: "Mythri Movie Makers",
    director: "Trivikram Srinivas",
    location: "Hyderabad / International Shoot",
    language: "Telugu / Tamil / Hindi",
    budget: "₹1.5–3 Cr (Lead Role)",
    deadline: "Dec 05, 2024",
    daysLeft: 42,
    escrow: true,
    verified: true,
    image: "/photos/real_08.jpg",
    synopsis:
      "High-octane action drama starring a street-level police officer uncovering a political conspiracy. Seeking a commanding female lead with action training.",
    roles: [
      { name: "IPS Officer Kavya", age: "25–33", gender: "Female" },
      { name: "Villain Sidekick", age: "28–40", gender: "Male" },
    ],
    tags: ["Pan-India", "Action", "Telugu", "Stunt Training Required"],
    color: "#fb923c",
  },
  {
    id: "cc-6",
    title: "Meera — Biographical Drama",
    subtitle: "National Award Submission Feature Film",
    type: "feature_film",
    typeLabel: "Feature Film",
    studio: "NFDC × Cinestaan Film Company",
    director: "Shonali Bose",
    location: "Rajasthan / Vrindavan",
    language: "Hindi / Braj Bhasha",
    budget: "₹50–90 Lakh (Lead)",
    deadline: "Nov 28, 2024",
    daysLeft: 35,
    escrow: true,
    verified: true,
    image: "/photos/real_02.png",
    synopsis:
      "A sweeping biographical retelling of the life of poet-saint Mirabai told through a contemporary lens. Requires trained Bharatanatyam and Kuchipudi dancers.",
    roles: [
      { name: "Meera (Young)", age: "18–24", gender: "Female" },
      { name: "Meera (Adult)", age: "28–38", gender: "Female" },
    ],
    tags: ["NFDC", "Classical Dance", "National Award", "Art House"],
    color: "#c084fc",
  },
];

const TYPES = [
  { id: "all", label: "All Formats", icon: Film },
  { id: "feature_film", label: "Feature Films", icon: Film },
  { id: "web_series", label: "OTT Series", icon: Tv },
  { id: "theatre", label: "Theatre", icon: Music },
  { id: "commercial", label: "Commercials", icon: Megaphone },
];


const STUDIO_PROJECTS = [
  {
    id: "antim_prahar",
    title: "Antim Prahar",
    type: "Action Crime Feature Film",
    stage: "Principal Photography (Day 14/48)",
    location: "Mumbai / Hyderabad",
    budget: "₹42.0 Crore",
    director: "Vikramaditya Motwane",
    banner: "Phantom Studios × Rangmanch",
    color: "#d4af61",
    statusPill: "SHOOTING ACTIVE",
    castCount: "42 Roles",
    activeSides: "8 Sides Encrypted",
  },
  {
    id: "mirabai_retold",
    title: "Mirabai Retold",
    type: "Biographical Period Drama",
    stage: "Pre-Production & Look-Tests",
    location: "Rajasthan / Vrindavan",
    budget: "₹28.5 Crore",
    director: "Shonali Bose",
    banner: "NFDC × Cinestaan Film Company",
    color: "#c084fc",
    statusPill: "PRE-PRODUCTION",
    castCount: "18 Roles",
    activeSides: "4 Sides Encrypted",
  },
  {
    id: "deccan_empire",
    title: "Deccan Empire",
    type: "Historical Action Thriller",
    stage: "Post-Production & VFX Dailies",
    location: "Hampi / Ramoji Film City",
    budget: "₹65.0 Crore",
    director: "S.S. Rajamouli Unit",
    banner: "Arka Mediaworks",
    color: "#38bdf8",
    statusPill: "POST & VFX",
    castCount: "85 Roles",
    activeSides: "12 Sides Encrypted",
  },
  {
    id: "bandra_nights",
    title: "Bandra Nights",
    type: "Contemporary OTT Drama Series",
    stage: "Active Ensemble Casting",
    location: "Mumbai / Bandra West",
    budget: "₹16.0 Crore",
    director: "Zoya Akhtar / Reema Kagti",
    banner: "Tiger Baby Films",
    color: "#ec4899",
    statusPill: "CASTING ACTIVE",
    castCount: "24 Roles",
    activeSides: "6 Sides Encrypted",
  },
];

const PHASES = [
  { id: "all", label: "All 108 Tools", count: 108, modules: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25] },
  { id: "pre_prod", label: "Pre-Production & Packaging", count: 8, modules: [3, 4] },
  { id: "auditions", label: "Casting & Callback Suite", count: 16, modules: [5, 6, 7] },
  { id: "legal_studio", label: "Guild Contracts & AI Studio", count: 10, modules: [8, 9] },
  { id: "script_post", label: "Script Room, VFX & Dailies", count: 10, modules: [10, 11] },
  { id: "onset_safety", label: "On-Set, ICVFX & Continuity", count: 7, modules: [12, 14] },
  { id: "distribution", label: "Theatrical, Box Office & OTT", count: 5, modules: [13] },
  { id: "sound_music", label: "Sound & Dolby Atmos Score", count: 5, modules: [15] },
  { id: "international_tax", label: "International & Tax Credits", count: 6, modules: [16] },
  { id: "franchise_security", label: "Franchise Canon & Security", count: 3, modules: [17] },
  { id: "crypto_dit_waterfall", label: "Smart Legal, DIT & Waterfall", count: 4, modules: [18] },
  { id: "virtual_prod_metaverse", label: "Virtual Production & Ancillary IP", count: 5, modules: [19] },
  { id: "screenplay_ip_boxoffice", label: "Screenplay IP, Voice Shield & Box Office", count: 6, modules: [20] },
  { id: "audition_cbfc_lab", label: "Self-Tape AI, Callbacks & CBFC", count: 3, modules: [21] },
  { id: "optics_art_ott_esg", label: "Optics, Art, OTT & ESG Suite (116–135)", count: 20, modules: [22, 23, 24, 25] },
];

const ROLE_GENDERS = [
  { id: "all", label: "All Roles" },
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
];

const AGE_BRACKETS = [
  { id: "all", label: "All Ages" },
  { id: "18-25", label: "18–25" },
  { id: "25-35", label: "25–35" },
  { id: "35-50", label: "35–50" },
  { id: "child", label: "Child / Teen" },
];

export default function CastingCallsPage() {
  // ── PORTAL ARCHITECTURE STATE ──
  const [activePortalTab, setActivePortalTab] = useState<"castings" | "director_suite" | "all">("castings");
  const [selectedProjectId, setSelectedProjectId] = useState("antim_prahar");
  const [selectedPhase, setSelectedPhase] = useState("all");
  const [toolSearch, setToolSearch] = useState("");
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedAge, setSelectedAge] = useState("all");
  const [selectedCastingForApply, setSelectedCastingForApply] = useState<typeof CASTINGS[0] | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [onlyEscrow, setOnlyEscrow] = useState(false);
  const [language, setLanguage] = useState("All Languages");

  // Module 3 Features State (Features #28, #29, #30)
  const [isPitchbookOpen, setIsPitchbookOpen] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [selectedPitchProject, setSelectedPitchProject] = useState("Antim Prahar");

  // Module 4 Features State (Features #31, #32, #33, #34, #35)
  const [isRoleBreakdownOpen, setIsRoleBreakdownOpen] = useState(false);
  const [isCodenameOpen, setIsCodenameOpen] = useState(false);
  const [isScriptEncryptionOpen, setIsScriptEncryptionOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isEscrowCalcOpen, setIsEscrowCalcOpen] = useState(false);

  // Module 5 Features State (Features #36, #37, #38, #39, #40)
  const [isKanbanOpen, setIsKanbanOpen] = useState(false);
  const [isDirectorRatingOpen, setIsDirectorRatingOpen] = useState(false);
  const [isBatchFeedbackOpen, setIsBatchFeedbackOpen] = useState(false);
  const [isEnsembleOpen, setIsEnsembleOpen] = useState(false);
  const [isDiversityOpen, setIsDiversityOpen] = useState(false);

  // Module 6 Features State (Features #41, #42, #43, #44, #45)
  const [isCallbackRoomOpen, setIsCallbackRoomOpen] = useState(false);
  const [isWaitingLobbyOpen, setIsWaitingLobbyOpen] = useState(false);
  const [isTeleprompterOpen, setIsTeleprompterOpen] = useState(false);
  const [isVenueGeofenceOpen, setIsVenueGeofenceOpen] = useState(false);
  const [isEmergencySosOpen, setIsEmergencySosOpen] = useState(false);

  // Module 7 Features State (Features #46, #47, #48, #49, #50, #51)
  const [isReadinessOpen, setIsReadinessOpen] = useState(false);
  const [isRecommendationOpen, setIsRecommendationOpen] = useState(false);
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(false);
  const [isWhatsAppBotOpen, setIsWhatsAppBotOpen] = useState(false);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [isVoiceoverOpen, setIsVoiceoverOpen] = useState(false);

  // Module 8 Features State (Features #52, #53, #54, #55, #56)
  const [isContractGeneratorOpen, setIsContractGeneratorOpen] = useState(false);
  const [isCallSheetOpen, setIsCallSheetOpen] = useState(false);
  const [isExpenseOpen, setIsExpenseOpen] = useState(false);
  const [isMinorPermitOpen, setIsMinorPermitOpen] = useState(false);
  const [isResidualsOpen, setIsResidualsOpen] = useState(false);

  // Module 9 Features State (Features #57, #58, #59, #60, #61)
  const [isVirtualLookTestOpen, setIsVirtualLookTestOpen] = useState(false);
  const [isIntimacyProtocolOpen, setIsIntimacyProtocolOpen] = useState(false);
  const [isDialectCoachOpen, setIsDialectCoachOpen] = useState(false);
  const [isStuntSafetyOpen, setIsStuntSafetyOpen] = useState(false);
  const [isStarPowerOpen, setIsStarPowerOpen] = useState(false);

  // Module 10 Features State (Features #62, #63, #64, #65, #66)
  const [isScriptVersioningOpen, setIsScriptVersioningOpen] = useState(false);
  const [isTableReadOpen, setIsTableReadOpen] = useState(false);
  const [isCharacterArcOpen, setIsCharacterArcOpen] = useState(false);
  const [isScriptBreakdownOpen, setIsScriptBreakdownOpen] = useState(false);
  const [isMusicCueOpen, setIsMusicCueOpen] = useState(false);

  // Module 11 Features State (Features #67, #68, #69, #70, #71)
  const [isVfxTrackingOpen, setIsVfxTrackingOpen] = useState(false);
  const [isColorGradeLutOpen, setIsColorGradeLutOpen] = useState(false);
  const [isAdrStudioOpen, setIsAdrStudioOpen] = useState(false);
  const [isCensorComplianceOpen, setIsCensorComplianceOpen] = useState(false);
  const [isScreeningRoomOpen, setIsScreeningRoomOpen] = useState(false);

  // Module 12 Features State (Features #72, #73)
  const [isIcvfxStageOpen, setIsIcvfxStageOpen] = useState(false);
  const [isDitLiveGradeOpen, setIsDitLiveGradeOpen] = useState(false);

  // Module 13 Features State (Features #74, #75, #76, #77, #78)
  const [isDcpPackagingOpen, setIsDcpPackagingOpen] = useState(false);
  const [isOttLicensingOpen, setIsOttLicensingOpen] = useState(false);
  const [isBoxOfficeTrackerOpen, setIsBoxOfficeTrackerOpen] = useState(false);
  const [isTheatricalCampaignOpen, setIsTheatricalCampaignOpen] = useState(false);
  const [isFilmFestivalManagerOpen, setIsFilmFestivalManagerOpen] = useState(false);
  const [isBulkCrowdOpen, setIsBulkCrowdOpen] = useState(false);
  const [isWardrobeContinuityOpen, setIsWardrobeContinuityOpen] = useState(false);
  const [isDailyWrapPayrollOpen, setIsDailyWrapPayrollOpen] = useState(false);
  const [isMinorWelfareOpen, setIsMinorWelfareOpen] = useState(false);
  const [isSpecialtyStuntOpen, setIsSpecialtyStuntOpen] = useState(false);

  // Module 15: Music, Dolby Atmos & Soundstage (Features #84 - #88)
  const [isOrchestralScoreOpen, setIsOrchestralScoreOpen] = useState(false);
  const [isDolbyAtmosSpatialOpen, setIsDolbyAtmosSpatialOpen] = useState(false);
  const [isSoundtrackLicensingOpen, setIsSoundtrackLicensingOpen] = useState(false);
  const [isVocalTimbreMatcherOpen, setIsVocalTimbreMatcherOpen] = useState(false);
  const [isFoleyAmbisonicsOpen, setIsFoleyAmbisonicsOpen] = useState(false);

  // Module 16: International Co-Production, Tax Credits & Foreign Sales (Features #89 - #93)
  const [isTaxRebateCalcOpen, setIsTaxRebateCalcOpen] = useState(false);
  const [isAtaCarnetLogisticsOpen, setIsAtaCarnetLogisticsOpen] = useState(false);
  const [isForeignCrewVisaOpen, setIsForeignCrewVisaOpen] = useState(false);
  const [isSubtitleDubQcOpen, setIsSubtitleDubQcOpen] = useState(false);
  const [isFilmMarketSalesOpen, setIsFilmMarketSalesOpen] = useState(false);
  const [isCompletionGuarantorOpen, setIsCompletionGuarantorOpen] = useState(false);

  // Module 17: Franchise Canon, Anti-Piracy Security & Archival Preservation (Features #95 - #97)
  const [isForensicScreenerOpen, setIsForensicScreenerOpen] = useState(false);
  const [isFilmRestorationOpen, setIsFilmRestorationOpen] = useState(false);
  const [isFranchiseCanonOpen, setIsFranchiseCanonOpen] = useState(false);

  // Module 18: Smart Legal eSign, DIT Media Offload & Revenue Waterfall (Features #98 - #101)
  const [isCryptographicEsignOpen, setIsCryptographicEsignOpen] = useState(false);
  const [isCameraMediaOffloadOpen, setIsCameraMediaOffloadOpen] = useState(false);
  const [isGlobalTerritoryWaterfallOpen, setIsGlobalTerritoryWaterfallOpen] = useState(false);
  const [isDialoguePunchUpOpen, setIsDialoguePunchUpOpen] = useState(false);

  // Module 19: AI Virtual Production, Metaverse Audition & Post-Theatrical Monetization (Features #102 - #106)
  const [isNerfLocationScoutOpen, setIsNerfLocationScoutOpen] = useState(false);
  const [isIntimacyStuntSafetyOpen, setIsIntimacyStuntSafetyOpen] = useState(false);
  const [isMicroExpressionOpen, setIsMicroExpressionOpen] = useState(false);
  const [isOttStreamQcOpen, setIsOttStreamQcOpen] = useState(false);
  const [isAncillaryMerchOpen, setIsAncillaryMerchOpen] = useState(false);

  // Module 20: AI Screenplay Rights, Defamation Shield & Box Office Predictor (Features #107 - #112)
  const [isScreenplayCopyrightOpen, setIsScreenplayCopyrightOpen] = useState(false);
  const [isDeepfakeShieldOpen, setIsDeepfakeShieldOpen] = useState(false);
  const [isRegionalDubOpen, setIsRegionalDubOpen] = useState(false);
  const [isDroneClearanceOpen, setIsDroneClearanceOpen] = useState(false);
  const [isMusicCueIprsOpen, setIsMusicCueIprsOpen] = useState(false);
  const [isBoxOfficePredictorOpen, setIsBoxOfficePredictorOpen] = useState(false);
  // Module 21: AI Audition Video Lab, Live Callback Dispatcher & CBFC Censor Compliance (Features #113 - #115)
  const [isSelfTapeAuditOpen, setIsSelfTapeAuditOpen] = useState(false);
  const [isCallbackDispatcherOpen, setIsCallbackDispatcherOpen] = useState(false);
  const [isCbfcComplianceOpen, setIsCbfcComplianceOpen] = useState(false);
  // Modules 22–25: Features #116–#135
  const [activeEnterpriseFeature, setActiveEnterpriseFeature] = useState<EnterpriseFeatureSpec | null>(null);
  const [isPostCastingOpen, setIsPostCastingOpen] = useState(false);

  // Spotlight Command+K Quick Launcher State
  const [isCommandKOpen, setIsCommandKOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandKOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectToolFromCommandK = (actionKey: string) => {
    switch (actionKey) {
      case "pitchbook": setIsPitchbookOpen(true); break;
      case "callback": setIsCallbackOpen(true); break;
      case "archival": setIsArchiveOpen(true); break;
      case "breakdown": setIsRoleBreakdownOpen(true); break;
      case "codename": setIsCodenameOpen(true); break;
      case "sides_encryption": setIsScriptEncryptionOpen(true); break;
      case "shooting_schedule": setIsScheduleOpen(true); break;
      case "escrow": setIsEscrowCalcOpen(true); break;
      case "kanban": setIsKanbanOpen(true); break;
      case "tax_rebate": setIsTaxRebateCalcOpen(true); break;
      case "carnet": setIsAtaCarnetLogisticsOpen(true); break;
      case "crew_visa": setIsForeignCrewVisaOpen(true); break;
      case "subtitle_qc": setIsSubtitleDubQcOpen(true); break;
      case "sales_rights": setIsFilmMarketSalesOpen(true); break;
      case "completion_guarantor": setIsCompletionGuarantorOpen(true); break;
      case "forensic_screener": setIsForensicScreenerOpen(true); break;
      case "film_restoration": setIsFilmRestorationOpen(true); break;
      case "franchise_canon": setIsFranchiseCanonOpen(true); break;
      case "crypto_esign": setIsCryptographicEsignOpen(true); break;
      case "camera_offload": setIsCameraMediaOffloadOpen(true); break;
      case "territory_waterfall": setIsGlobalTerritoryWaterfallOpen(true); break;
      case "dialogue_punchup": setIsDialoguePunchUpOpen(true); break;
      case "nerf_scout": setIsNerfLocationScoutOpen(true); break;
      case "intimacy_stunt": setIsIntimacyStuntSafetyOpen(true); break;
      case "micro_expression": setIsMicroExpressionOpen(true); break;
      case "ott_qc": setIsOttStreamQcOpen(true); break;
      case "ancillary_merch": setIsAncillaryMerchOpen(true); break;
      case "screenplay_copyright": setIsScreenplayCopyrightOpen(true); break;
      case "deepfake_shield": setIsDeepfakeShieldOpen(true); break;
      case "regional_dub": setIsRegionalDubOpen(true); break;
      case "drone_clearance": setIsDroneClearanceOpen(true); break;
      case "music_cue_iprs": setIsMusicCueIprsOpen(true); break;
      case "boxoffice_predictor": setIsBoxOfficePredictorOpen(true); break;
      case "self_tape_audit": setIsSelfTapeAuditOpen(true); break;
      case "callback_dispatcher": setIsCallbackDispatcherOpen(true); break;
      case "cbfc_compliance": setIsCbfcComplianceOpen(true); break;
      default: {
        const matched = ENTERPRISE_FEATURES_116_TO_135.find((f) => f.actionKey === actionKey);
        if (matched) setActiveEnterpriseFeature(matched);
        else setActivePortalTab("director_suite");
        break;
      }
    }
  };

  const filtered = useMemo(() => {
    return CASTINGS.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.synopsis.toLowerCase().includes(q) ||
        c.studio.toLowerCase().includes(q) ||
        c.roles.some((r) => r.name.toLowerCase().includes(q));
      const matchType = type === "all" || c.type === type;
      const matchEscrow = !onlyEscrow || c.escrow;
      const matchLang =
        language === "All Languages" || c.language.includes(language);

      const matchGender =
        selectedGender === "all" ||
        c.roles.some((r) => r.gender.toLowerCase().includes(selectedGender.toLowerCase()));

      const matchAge =
        selectedAge === "all" ||
        c.roles.some((r) => {
          if (selectedAge === "18-25") return r.age.includes("18") || r.age.includes("24") || r.age.includes("25");
          if (selectedAge === "25-35") return r.age.includes("25") || r.age.includes("30") || r.age.includes("35") || r.age.includes("28");
          if (selectedAge === "35-50") return r.age.includes("35") || r.age.includes("40") || r.age.includes("45") || r.age.includes("50");
          if (selectedAge === "child") return r.age.includes("8") || r.age.includes("10") || r.age.includes("12") || r.age.includes("14") || r.age.includes("Child");
          return true;
        });

      return matchSearch && matchType && matchEscrow && matchLang && matchGender && matchAge;
    });
  }, [search, type, onlyEscrow, language, selectedGender, selectedAge]);

  const currentProjectObj = STUDIO_PROJECTS.find((p) => p.id === selectedProjectId) || STUDIO_PROJECTS[0];

  const isModuleVisible = (modNum: number, keywords: string) => {
    const matchesPhase =
      selectedPhase === "all" ||
      PHASES.find((p) => p.id === selectedPhase)?.modules.includes(modNum);
    const q = toolSearch.toLowerCase().trim();
    const matchesSearch = !q || keywords.toLowerCase().includes(q);
    return matchesPhase && matchesSearch;
  };


  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: "100vh",
          backgroundColor: "#040406",
          color: "#f8f8f6",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        {/* ── HERO HEADER ── */}
        <section
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "48px 32px 40px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontSize: "10px",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.28em",
              color: "#d4af61",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            ✦ NATIONAL CASTING DIRECTORY • VERIFIED PRODUCTIONS ONLY
          </p>

          {/* Title row */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: "32px",
              flexWrap: "wrap",
              marginBottom: "32px",
            }}
          >
            <div>
              <h1
                className="font-cinema"
                style={{
                  fontSize: "clamp(32px, 5vw, 58px)",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.05,
                  margin: "0 0 12px 0",
                }}
              >
                Current Castings &amp;<br />
                <span style={{ color: "#d4af61" }}>Open Productions</span>
              </h1>
              <p
                style={{
                  fontSize: "14px",
                  color: "#9a9aa8",
                  maxWidth: "560px",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                Direct audition submissions for accredited Indian feature films, OTT originals, theatre, and commercials. All engagements under{" "}
                <span style={{ color: "#d4af61" }}>CINTAA fair-play standards</span> and escrow-protected compensation.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: "32px", flexShrink: 0 }}>
              {[
                { value: "42", label: "Active Sides" },
                { value: "₹1.8 Cr", label: "Escrow Secured", gold: true },
                { value: "18", label: "Studios Live" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div
                    className="font-cinema"
                    style={{
                      fontSize: "28px",
                      fontWeight: 700,
                      color: s.gold ? "#d4af61" : "#ffffff",
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "#606070",
                      marginTop: "4px",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* ══════════════════════════════════════════════════════════════
              PORTAL VIEW MODE SWITCHER (Actor Audition Portal vs Director Suite)
          ══════════════════════════════════════════════════════════════ */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
              padding: "12px 18px",
              backgroundColor: "rgba(10, 10, 16, 0.8)",
              border: "1px solid rgba(212, 175, 97, 0.3)",
              borderRadius: "16px",
              marginBottom: "32px",
              backdropFilter: "blur(12px)",
            }}
          >
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <button
                onClick={() => setActivePortalTab("castings")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border:
                    activePortalTab === "castings"
                      ? "1px solid #d4af61"
                      : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor:
                    activePortalTab === "castings"
                      ? "rgba(212,175,97,0.18)"
                      : "transparent",
                  color: activePortalTab === "castings" ? "#ffffff" : "#9ca3af",
                  fontSize: "12px",
                  fontWeight: activePortalTab === "castings" ? 700 : 500,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <span>🎭</span>
                <span>OPEN CASTING CALLS ({filtered.length})</span>
                {activePortalTab === "castings" && (
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: "#d4af61",
                    }}
                  />
                )}
              </button>

              <button
                onClick={() => setActivePortalTab("director_suite")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 20px",
                  borderRadius: "10px",
                  border:
                    activePortalTab === "director_suite"
                      ? "1px solid #d4af61"
                      : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor:
                    activePortalTab === "director_suite"
                      ? "rgba(212,175,97,0.18)"
                      : "transparent",
                  color: activePortalTab === "director_suite" ? "#ffffff" : "#9ca3af",
                  fontSize: "12px",
                  fontWeight: activePortalTab === "director_suite" ? 700 : 500,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <span>🎬</span>
                <span>STUDIO DIRECTOR SUITE (108 TOOLS)</span>
                {activePortalTab === "director_suite" && (
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: "#d4af61",
                    }}
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsPostCastingOpen(true)}
                className="btn-cinema-gold"
                style={{
                  padding: "10px 16px",
                  borderRadius: "10px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  fontWeight: 800,
                }}
              >
                + POST LIVE CASTING CALL
              </button>

              <button
                onClick={() => setActivePortalTab("all")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  border:
                    activePortalTab === "all"
                      ? "1px solid #d4af61"
                      : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor:
                    activePortalTab === "all"
                      ? "rgba(212,175,97,0.18)"
                      : "transparent",
                  color: activePortalTab === "all" ? "#ffffff" : "#6b7280",
                  fontSize: "11px",
                  fontWeight: activePortalTab === "all" ? 700 : 500,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <span>✦</span>
                <span>UNIFIED OVERVIEW</span>
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                onClick={() => setIsCommandKOpen(true)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(212, 175, 97, 0.12)",
                  border: "1px solid rgba(212, 175, 97, 0.35)",
                  color: "#d4af61",
                  fontSize: "11px",
                  fontWeight: 700,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <span>⚡</span>
                <span>QUICK LAUNCHER</span>
                <kbd
                  style={{
                    fontSize: "9px",
                    padding: "2px 5px",
                    borderRadius: "4px",
                    backgroundColor: "rgba(0,0,0,0.6)",
                    border: "1px solid rgba(212, 175, 97, 0.4)",
                    color: "#fff",
                  }}
                >
                  ⌘K
                </kbd>
              </button>

              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "monospace",
                  padding: "3px 10px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(16,185,129,0.15)",
                  color: "#6ee7b7",
                  border: "1px solid rgba(16,185,129,0.3)",
                }}
              >
                CINTAA ESCROW ACTIVE
              </span>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              DIRECTOR SUITE: MASTER ACTIVE PROJECT BAR & PHASE NAVIGATION
          ══════════════════════════════════════════════════════════════ */}
          <div
            style={{
              display:
                activePortalTab === "director_suite" || activePortalTab === "all"
                  ? "block"
                  : "none",
              marginBottom: "32px",
            }}
          >
            {/* Master Project Context Selector */}
            <div
              style={{
                borderRadius: "18px",
                backgroundColor: "rgba(14, 14, 22, 0.9)",
                border: "1px solid rgba(212, 175, 97, 0.35)",
                padding: "20px 24px",
                marginBottom: "20px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "14px",
                  marginBottom: "14px",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.2em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                      marginBottom: "6px",
                    }}
                  >
                    ★ MASTER STUDIO PROJECT CONTEXT (SYNCHRONIZES ALL 74 TOOLS)
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <select
                      value={selectedProjectId}
                      onChange={(e) => {
                        setSelectedProjectId(e.target.value);
                        const p = STUDIO_PROJECTS.find((x) => x.id === e.target.value);
                        if (p) setSelectedPitchProject(p.title);
                      }}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "10px",
                        backgroundColor: "#07070b",
                        border: "1px solid #d4af61",
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 700,
                        fontFamily: "monospace",
                        cursor: "pointer",
                        outline: "none",
                      }}
                    >
                      {STUDIO_PROJECTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          🎬 {p.title} — {p.type}
                        </option>
                      ))}
                    </select>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#d4af61",
                        border: "1px solid rgba(212,175,97,0.3)",
                        fontSize: "10px",
                        fontWeight: 700,
                        fontFamily: "monospace",
                      }}
                    >
                      {currentProjectObj.statusPill}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "10px", color: "#6b7280", fontFamily: "monospace" }}>DIRECTOR &amp; BANNER</div>
                    <div style={{ fontSize: "12px", color: "#ffffff", fontWeight: 600 }}>{currentProjectObj.director} • {currentProjectObj.banner}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "10px", color: "#6b7280", fontFamily: "monospace" }}>SHOOT STAGE</div>
                    <div style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 600 }}>{currentProjectObj.stage}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "10px", color: "#6b7280", fontFamily: "monospace" }}>ESCROW BUDGET</div>
                    <div style={{ fontSize: "12px", color: "#10b981", fontWeight: 700 }}>{currentProjectObj.budget}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Phase Navigation Ribbon with Tool Search */}
            <div
              style={{
                borderRadius: "16px",
                backgroundColor: "rgba(10, 10, 16, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
              }}
            >
              {/* Phase Chips */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {PHASES.map((phase) => {
                  const isSelected = selectedPhase === phase.id;
                  return (
                    <button
                      key={phase.id}
                      onClick={() => setSelectedPhase(phase.id)}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "8px",
                        border: isSelected
                          ? "1px solid #d4af61"
                          : "1px solid rgba(255,255,255,0.06)",
                        backgroundColor: isSelected
                          ? "rgba(212,175,97,0.18)"
                          : "rgba(255,255,255,0.03)",
                        color: isSelected ? "#ffffff" : "#9ca3af",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        fontWeight: isSelected ? 700 : 500,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {phase.label} ({phase.count})
                    </button>
                  );
                })}
              </div>

              {/* Tool Search Input */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 12px",
                  backgroundColor: "#07070b",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "8px",
                  minWidth: "260px",
                }}
              >
                <Search size={14} color="#606070" />
                <input
                  type="text"
                  value={toolSearch}
                  onChange={(e) => setToolSearch(e.target.value)}
                  placeholder="Quick find tool e.g. KDM, stunt, payroll..."
                  style={{
                    background: "none",
                    border: "none",
                    outline: "none",
                    color: "#ffffff",
                    fontSize: "11px",
                    fontFamily: "monospace",
                    width: "100%",
                  }}
                />
                {toolSearch && (
                  <button
                    onClick={() => setToolSearch("")}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#6b7280",
                      fontSize: "10px",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ── CASTING DIRECTOR SUITE • MODULE 3 (FEATURES 28, 29, 30) ── */}
          <section style={{ marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(3, "pitchbook callback dispatcher talent archive roster director command center") ? "block" : "none" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.22em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    CASTING DIRECTOR COMMAND CENTER
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(16, 185, 129, 0.15)",
                      color: "#34d399",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    LIVE PRODUCTION SUITE
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff", margin: 0 }}
                >
                  Executive Pitchbooks, Callback Dispatcher &amp; Studio Archive
                </h2>
              </div>
            </div>

            {/* 3 Dedicated Module Cards (Not merged!) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 28 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4af61";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212, 175, 97, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background:
                            "linear-gradient(135deg, rgba(212,175,97,0.2) 0%, rgba(212,175,97,0.05) 100%)",
                          border: "1px solid rgba(212,175,97,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileText size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Shortlist PDF Pitchbook
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#f4e2b8",
                        border: "1px solid rgba(212,175,97,0.3)",
                      }}
                    >
                      EXECUTIVE SUITE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Auto-generate pitch presentations for Producers &amp; Network Executives (Netflix, Prime, NFDC, Zee) with candidate scorecards, remuneration estimates, and confidential watermarking.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4 Candidates Shortlisted
                  </span>
                  <button
                    onClick={() => {
                      setSelectedPitchProject("Antim Prahar");
                      setIsPitchbookOpen(true);
                    }}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN PITCHBOOK →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 29 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(52, 211, 153, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#34d399";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(52, 211, 153, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "rgba(52,211,153,0.12)",
                          border: "1px solid rgba(52,211,153,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#34d399",
                          flexShrink: 0,
                        }}
                      >
                        <Calendar size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Audition Callback Dispatcher
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(52,211,153,0.15)",
                        color: "#34d399",
                        border: "1px solid rgba(52,211,153,0.3)",
                      }}
                    >
                      AUTO-SCHEDULER
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Batch-invite actors to Round-2 callbacks at Famous Studios Mumbai or virtual HD rooms. Includes auto-slotted intervals, attached encrypted sides, and .ics calendar sync.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4 Slots Available • 20m
                  </span>
                  <button
                    onClick={() => {
                      setSelectedPitchProject("Antim Prahar");
                      setIsCallbackOpen(true);
                    }}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    DISPATCH CALLBACKS →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 30 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(167, 139, 250, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#a78bfa";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(167, 139, 250, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "rgba(167,139,250,0.12)",
                          border: "1px solid rgba(167,139,250,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#a78bfa",
                          flexShrink: 0,
                        }}
                      >
                        <Archive size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Archival Talent Database
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(167,139,250,0.15)",
                        color: "#c4b5fd",
                        border: "1px solid rgba(167,139,250,0.3)",
                      }}
                    >
                      STUDIO VAULT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Search the studio&apos;s private internal archive across past productions (Kaarvan, Dhoop Ki Deewar), filter by director ratings (4.0+), review critique, and fast-track invites.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4 Verified Records • 4.5+ ★
                  </span>
                  <button
                    onClick={() => setIsArchiveOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    EXPLORE ARCHIVE →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ── CASTING CALL & PRODUCTION PUBLISHER • MODULE 4 (FEATURES 31, 32, 33, 34, 35) ── */}
          <section style={{ marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(4, "role breakdown project codename script sides encryption shooting schedule escrow budget calculator publisher") ? "block" : "none" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.22em",
                      color: "#60a5fa",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    CASTING CALL &amp; PRODUCTION PUBLISHER
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(96, 165, 250, 0.15)",
                      color: "#93c5fd",
                      border: "1px solid rgba(96, 165, 250, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    STUDIO PUBLISHING SUITE
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff", margin: 0 }}
                >
                  Production Breakdowns, Codenames, Sides Encryption &amp; Escrow
                </h2>
              </div>
            </div>

            {/* 5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 31 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(96, 165, 250, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#60a5fa";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(96, 165, 250, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background:
                            "linear-gradient(135deg, rgba(96,165,250,0.2) 0%, rgba(96,165,250,0.05) 100%)",
                          border: "1px solid rgba(96,165,250,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#60a5fa",
                          flexShrink: 0,
                        }}
                      >
                        <Users size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Multi-Role Role Breakdown
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(96,165,250,0.15)",
                        color: "#93c5fd",
                        border: "1px solid rgba(96,165,250,0.3)",
                      }}
                    >
                      ROLE BUILDER
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Structure Leads, Supporting, Antagonists, Day Players, and Background Extras in a single listing with age brackets, dialect demands, and billing tiers.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    5 Roles Configured
                  </span>
                  <button
                    onClick={() => setIsRoleBreakdownOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN ROLE BUILDER →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 32 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(245, 158, 11, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f59e0b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "rgba(245,158,11,0.12)",
                          border: "1px solid rgba(245,158,11,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f59e0b",
                          flexShrink: 0,
                        }}
                      >
                        <Lock size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Confidential Project Codenames
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: "#fde68a",
                        border: "1px solid rgba(245,158,11,0.3)",
                      }}
                    >
                      PROJECT ALIAS
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Post high-profile casting calls under project alias titles (e.g., Project Falcon) with masked director identities and IT Act Section 72A NDA gating.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Alias: Project Falcon-1857
                  </span>
                  <button
                    onClick={() => setIsCodenameOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ARM CODENAME SHIELD →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 33 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(236, 72, 153, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#ec4899";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(236, 72, 153, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "rgba(236,72,153,0.12)",
                          border: "1px solid rgba(236,72,153,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ec4899",
                          flexShrink: 0,
                        }}
                      >
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Script Sides Encryption &amp; Watermark
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(236,72,153,0.15)",
                        color: "#fbcfe8",
                        border: "1px solid rgba(236,72,153,0.3)",
                      }}
                    >
                      AES-256 VAULT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Distribute tamper-proof script sides with Aadhaar forensic watermarks, two-factor mobile OTP gates, and 48-hour self-destructing links.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    6 Pages • 2.8 MB • Encrypted
                  </span>
                  <button
                    onClick={() => setIsScriptEncryptionOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ENCRYPT SIDES →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 34 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(16, 185, 129, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "rgba(16,185,129,0.12)",
                          border: "1px solid rgba(16,185,129,0.35)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <MapPin size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Location &amp; Shooting Schedule
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#a7f3d0",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      3-LEG SCHEDULE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Transparent 42-day shooting schedule breakdown across Mumbai, Rajasthan, and London with business flights, 5-star lodging, and night-shift allowances.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    42 Days • 3 Locations
                  </span>
                  <button
                    onClick={() => setIsScheduleOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW SCHEDULE →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 35 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4af61";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212, 175, 97, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background:
                            "linear-gradient(135deg, rgba(212,175,97,0.2) 0%, rgba(212,175,97,0.05) 100%)",
                          border: "1px solid rgba(212,175,97,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <CreditCard size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Remuneration &amp; Escrow Scale
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#fde68a",
                        border: "1px solid rgba(212,175,97,0.3)",
                      }}
                    >
                      ESCROW SCALE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Calculate professional fees against CINTAA guild minimum benchmarks with automatic Section 194J TDS deductions and RBI-backed bank escrow locking.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    188% Above Guild Min
                  </span>
                  <button
                    onClick={() => setIsEscrowCalcOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CALCULATE ESCROW →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════════════════════════════════
              MODULE 5: CASTING PIPELINE & APPLICANT INTELLIGENCE (Features 36–40)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(5, "kanban pipeline applicant intelligence audition rating batch feedback ensemble chemistry diversity analytics") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(56, 189, 248, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(56, 189, 248, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 5 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.22em",
                      color: "#38bdf8",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    CASTING PIPELINE &amp; APPLICANT INTELLIGENCE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(56, 189, 248, 0.15)",
                      color: "#7dd3fc",
                      border: "1px solid rgba(56, 189, 248, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    DIRECTOR SUITE
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff", margin: 0 }}
                >
                  Applicant Kanban, Director Scoring, Feedback Dispatch &amp; Chemistry
                </h2>
              </div>
            </div>

            {/* 5 Dedicated Standalone Feature Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 36 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#38bdf8";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(56, 189, 248, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(56,189,248,0.2) 0%, rgba(56,189,248,0.05) 100%)",
                          border: "1px solid rgba(56,189,248,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#38bdf8",
                          flexShrink: 0,
                        }}
                      >
                        <Kanban size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          5-Stage Kanban Pipeline
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(56,189,248,0.15)",
                        color: "#7dd3fc",
                        border: "1px solid rgba(56,189,248,0.3)",
                      }}
                    >
                      PIPELINE BOARD
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Visualize and advance audition tapes through 5 industry-standard stages: Submitted, Under Review, Shortlisted, Callback, and Selected with audit logs.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    5 Active Stages
                  </span>
                  <button
                    onClick={() => setIsKanbanOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN KANBAN PIPELINE →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 37 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(245, 158, 11, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f59e0b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)",
                          border: "1px solid rgba(245,158,11,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f59e0b",
                          flexShrink: 0,
                        }}
                      >
                        <Star size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Director Rating &amp; Notes
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: "#fde68a",
                        border: "1px solid rgba(245,158,11,0.3)",
                      }}
                    >
                      DIRECTOR CRITIQUE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Multi-vector evaluation across Screen Presence, Diction, Emotional Range, Script Adherence, and Chemistry with timestamped playback markers.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ★ 5.0 Rating Matrix
                  </span>
                  <button
                    onClick={() => setIsDirectorRatingOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    RATE AUDITIONS →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 38 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(16, 185, 129, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                          border: "1px solid rgba(16,185,129,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <Send size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Batch Feedback Dispatcher
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#a7f3d0",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      NO-GHOSTING DISPATCH
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Automate personalized constructive feedback over WhatsApp and Email for non-selected talent under the Fair-Play Zero Ghosting Charter.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Multi-Channel Broadcast
                  </span>
                  <button
                    onClick={() => setIsBatchFeedbackOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    DISPATCH FEEDBACK →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 39 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(168, 85, 247, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#a855f7";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(168,85,247,0.05) 100%)",
                          border: "1px solid rgba(168,85,247,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#a855f7",
                          flexShrink: 0,
                        }}
                      >
                        <Users size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Ensemble Chemistry
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(168,85,247,0.15)",
                        color: "#e9d5ff",
                        border: "1px solid rgba(168,85,247,0.3)",
                      }}
                    >
                      CO-STAR SYNERGY
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Side-by-side computer vision pairing test analyzing height differential (+7&quot;), vocal frequency balance (Baritone vs Alto), and 94.8% chemistry index.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    94.8% Synergy Match
                  </span>
                  <button
                    onClick={() => setIsEnsembleOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    PAIR LEAD TALENT →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 40 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(236, 72, 153, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#ec4899";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(236, 72, 153, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(236,72,153,0.2) 0%, rgba(236,72,153,0.05) 100%)",
                          border: "1px solid rgba(236,72,153,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ec4899",
                          flexShrink: 0,
                        }}
                      >
                        <PieChart size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Casting Diversity Analytics
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(236,72,153,0.15)",
                        color: "#fbcfe8",
                        border: "1px solid rgba(236,72,153,0.3)",
                      }}
                    >
                      DEMOGRAPHICS AUDIT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time representation telemetry across Pan-India zones (North, South, East, West), theatre vs screen alumni ratios, and gender equity benchmarks.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    642 Auditions Telemetry
                  </span>
                  <button
                    onClick={() => setIsDiversityOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW DIVERSITY INDEX →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════════════════════════════════
              MODULE 6: VIRTUAL CALLBACK SUITE & ANTI-CASTING COUCH ESCROW SHIELD (Features 41–45)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(6, "virtual callback room waiting lobby teleprompter venue geofence emergency sos anti-casting couch escrow shield") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(6, 182, 212, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(6, 182, 212, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 6 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.22em",
                      color: "#06b6d4",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    VIRTUAL CALLBACK SUITE &amp; ESCROW SAFETY SHIELD
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(6, 182, 212, 0.15)",
                      color: "#a5f3fc",
                      border: "1px solid rgba(6, 182, 212, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    PRODUCTION INTEGRITY
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff", margin: 0 }}
                >
                  Live WebRTC Callback, Green Room, Teleprompter &amp; Safety Geofence
                </h2>
              </div>
            </div>

            {/* 5 Dedicated Standalone Feature Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 6: FEATURE 41 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(6, 182, 212, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#06b6d4";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(6, 182, 212, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.05) 100%)",
                          border: "1px solid rgba(6,182,212,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#06b6d4",
                          flexShrink: 0,
                        }}
                      >
                        <Video size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Virtual WebRTC Audition Room
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(6,182,212,0.15)",
                        color: "#a5f3fc",
                        border: "1px solid rgba(6,182,212,0.3)",
                      }}
                    >
                      WEBRTC 1080P
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Broadcast-grade interactive video audition room with low-latency 18ms WebRTC peer connection, in-call director prompts, and ProRes audio stem capture.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    1080p @ 60 FPS Master
                  </span>
                  <button
                    onClick={() => setIsCallbackRoomOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ENTER LIVE ROOM →
                  </button>
                </div>
              </div>

              {/* CARD 7: FEATURE 42 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(234, 179, 8, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#eab308";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(234, 179, 8, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(234,179,8,0.2) 0%, rgba(234,179,8,0.05) 100%)",
                          border: "1px solid rgba(234,179,8,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#eab308",
                          flexShrink: 0,
                        }}
                      >
                        <Clock size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Automated Waiting Lobby
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(234,179,8,0.15)",
                        color: "#fef08a",
                        border: "1px solid rgba(234,179,8,0.3)",
                      }}
                    >
                      DIGITAL GREEN ROOM
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Performer queue order tracker (#3 in line), live countdown wait clock (~8 mins), pre-stage camera lighting check, and director audio buzzer admit chime.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Live Queue #3
                  </span>
                  <button
                    onClick={() => setIsWaitingLobbyOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN GREEN ROOM →
                  </button>
                </div>
              </div>

              {/* CARD 8: FEATURE 43 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(99, 102, 241, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#6366f1";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(99,102,241,0.05) 100%)",
                          border: "1px solid rgba(99,102,241,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#6366f1",
                          flexShrink: 0,
                        }}
                      >
                        <FileText size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Studio Live Teleprompter
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(99,102,241,0.15)",
                        color: "#c7d2fe",
                        border: "1px solid rgba(99,102,241,0.3)",
                      }}
                    >
                      STUDIO PROMPTER
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Synchronized scrolling prompter with 120–320 WPM speed slider, font scaling, reverse mirror mode for glass beam-splitters, and director remote pause.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    160 WPM • Mirror Rig
                  </span>
                  <button
                    onClick={() => setIsTeleprompterOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH TELEPROMPTER →
                  </button>
                </div>
              </div>

              {/* CARD 9: FEATURE 44 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(239, 68, 68, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#ef4444";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.05) 100%)",
                          border: "1px solid rgba(239,68,68,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ef4444",
                          flexShrink: 0,
                        }}
                      >
                        <ShieldAlert size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Venue Geofencing Shield
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(239,68,68,0.15)",
                        color: "#fca5a5",
                        border: "1px solid rgba(239,68,68,0.3)",
                      }}
                    >
                      SAFE VENUE PROTOCOL
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Strict anti-casting-couch enforcement: Auditions strictly geofenced to certified commercial studio premises with BMC licenses; private venues auto-blocked.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    150m Studio Perimeter
                  </span>
                  <button
                    onClick={() => setIsVenueGeofenceOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VERIFY VENUE GEOFENCE →
                  </button>
                </div>
              </div>

              {/* CARD 10: FEATURE 45 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(244, 63, 94, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f43f5e";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(244, 63, 94, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(244,63,94,0.2) 0%, rgba(244,63,94,0.05) 100%)",
                          border: "1px solid rgba(244,63,94,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f43f5e",
                          flexShrink: 0,
                        }}
                      >
                        <PhoneCall size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          CINTAA 24/7 SOS &amp; Escrow
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(244,63,94,0.15)",
                        color: "#fecdd3",
                        border: "1px solid rgba(244,63,94,0.3)",
                      }}
                    >
                      EMERGENCY LIFELINE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    1-Tap emergency legal dispatch to CINTAA Helpline &amp; Police (1090) with automated 100% production escrow fund freeze (₹1.20 Cr locked) upon safety complaint.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹1.20 Cr Escrow Shield
                  </span>
                  <button
                    onClick={() => setIsEmergencySosOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN SOS SHIELD →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════════════════════════════════
              MODULE 7: TALENT ECOSYSTEM, DISCOVERY & DUBBING SUITE (Features 46–51)
              6 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(7, "profile readiness score automated role recommendation booking availability calendar whatsapp audition bot spotlight arena voiceover dubbing") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(212, 175, 97, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 7 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.22em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    TALENT ECOSYSTEM, DISCOVERY &amp; DUBBING SUITE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f4e2b8",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    ECOSYSTEM &amp; TALENT VAULT
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{ fontSize: "22px", fontWeight: 700, color: "#ffffff", margin: 0 }}
                >
                  Profile Readiness, AI Role Match, Calendar Holds, WhatsApp Bot &amp; Dubbing
                </h2>
              </div>
            </div>

            {/* 6 Dedicated Standalone Feature Cards */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 46 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4af61";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212, 175, 97, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212,175,97,0.2) 0%, rgba(212,175,97,0.05) 100%)",
                          border: "1px solid rgba(212,175,97,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <TrendingUp size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Profile Readiness Gauge
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#f4e2b8",
                        border: "1px solid rgba(212,175,97,0.3)",
                      }}
                    >
                      READINESS SCORE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Algorithmic profile audit scoring headshot aspect ratio, 48kHz vocal reel, and CINTAA verification to unlock 4.2x casting director search boost.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    85% Production Score
                  </span>
                  <button
                    onClick={() => setIsReadinessOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ANALYZE READINESS →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 47 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(139, 92, 246, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#8b5cf6";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0.05) 100%)",
                          border: "1px solid rgba(139,92,246,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#8b5cf6",
                          flexShrink: 0,
                        }}
                      >
                        <Sparkles size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Role Recommendation Feed
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(139,92,246,0.15)",
                        color: "#c4b5fd",
                        border: "1px solid rgba(139,92,246,0.3)",
                      }}
                    >
                      SMART MATCH
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Personalized casting radar matching regional dialect fluency, playable age brackets, and stage training against verified active production listings.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    97% Compatibility Match
                  </span>
                  <button
                    onClick={() => setIsRecommendationOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW AI MATCHES →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 48 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(16, 185, 129, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                          border: "1px solid rgba(16,185,129,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <Calendar size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Availability &amp; 1st Option Holds
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#a7f3d0",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      CALENDAR HOLD
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time synchronized shoot calendar managing producer 1st-option challenge windows (48h), travel legs, and dispute-free date reservations.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    14 Shoot Days Confirmed
                  </span>
                  <button
                    onClick={() => setIsAvailabilityOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MANAGE SCHEDULE →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 49 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(34, 197, 94, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#22c55e";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(34, 197, 94, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(34,197,94,0.2) 0%, rgba(34,197,94,0.05) 100%)",
                          border: "1px solid rgba(34,197,94,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#22c55e",
                          flexShrink: 0,
                        }}
                      >
                        <Smartphone size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          WhatsApp Audition Bot
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(34,197,94,0.15)",
                        color: "#86efac",
                        border: "1px solid rgba(34,197,94,0.3)",
                      }}
                    >
                      RURAL GATEWAY
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Zero-barrier audition ingestion for Tier 2/3 performers: receive watermarked script sides PDF and submit self-tapes directly over WhatsApp.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    WhatsApp Gateway Active
                  </span>
                  <button
                    onClick={() => setIsWhatsAppBotOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN AUDITION BOT →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 50 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(234, 179, 8, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#eab308";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(234, 179, 8, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(234,179,8,0.2) 0%, rgba(234,179,8,0.05) 100%)",
                          border: "1px solid rgba(234,179,8,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#eab308",
                          flexShrink: 0,
                        }}
                      >
                        <Trophy size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Rangmanch Spotlight Arena
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(234,179,8,0.15)",
                        color: "#fef08a",
                        border: "1px solid rgba(234,179,8,0.3)",
                      }}
                    >
                      TALENT HUNT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    National monologue showdown with verified casting director jury critiques, public audience voting applause index, and winner masterclass passes.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Week 42 Live Showdown
                  </span>
                  <button
                    onClick={() => setIsSpotlightOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ENTER SPOTLIGHT →
                  </button>
                </div>
              </div>

              {/* CARD 6: FEATURE 51 */}
              <div
                style={{
                  backgroundColor: "#0d0d16",
                  border: "1px solid rgba(14, 165, 233, 0.28)",
                  borderRadius: "18px",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#0ea5e9";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(14, 165, 233, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(14,165,233,0.2) 0%, rgba(14,165,233,0.05) 100%)",
                          border: "1px solid rgba(14,165,233,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#0ea5e9",
                          flexShrink: 0,
                        }}
                      >
                        <Mic size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Voiceover &amp; Dubbing Studio
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(14,165,233,0.15)",
                        color: "#7dd3fc",
                        border: "1px solid rgba(14,165,233,0.3)",
                      }}
                    >
                      VOICE VAULT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    22 Scheduled regional languages directory, Baritone/Alto vocal timbre analysis, 48kHz audio waveform inspection, and per-word rate card generator.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    22 Regional Languages
                  </span>
                  <button
                    onClick={() => setIsVoiceoverOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    AUDITION DUBBING →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════════════════════════
              MODULE 8: GUILD LEGAL, DIGITAL CONTRACTS & ESCROW TELEMETRY (Features 52-56)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(8, "digital contract generator call sheet expense reimbursement minor work permit residuals calculator guild legal telemetry") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(212, 175, 97, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 8 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.2em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    GUILD LEGAL, DIGITAL CONTRACTS &amp; ESCROW TELEMETRY
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f4e2b8",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    CINTAA &amp; WICA COMPLIANCE
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    margin: 0,
                  }}
                >
                  Actor Legal Protection &amp; On-Set Operations Hub
                </h2>
                <p style={{ fontSize: "12px", color: "#8a8a9a", margin: "4px 0 0 0" }}>
                  Standard CINTAA model contracts, digital call-sheets, daily per diem OCR payouts, minor permits, and secondary OTT streaming residuals.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#d4af61",
                  backgroundColor: "rgba(212, 175, 97, 0.08)",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: "1px solid rgba(212, 175, 97, 0.2)",
                }}
              >
                ● 5 PRODUCTION TOOLS ONLINE
              </div>
            </div>

            {/* 5 Dedicated Standalone Cards for Module 8 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 52 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4af61";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212, 175, 97, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212,175,97,0.2) 0%, rgba(212,175,97,0.05) 100%)",
                          border: "1px solid rgba(212,175,97,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileSignature size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Digital Actor Contract &amp; Stamp
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#f4e2b8",
                        border: "1px solid rgba(212,175,97,0.3)",
                      }}
                    >
                      CINTAA STAMP
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Standard Cine &amp; TV Artists Association (CINTAA) performer agreements with Aadhaar OTP eSign, overtime clauses, rest turnaround, and 100% escrow lock.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    NeSL Legal Stamp
                  </span>
                  <button
                    onClick={() => setIsContractGeneratorOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    GENERATE CONTRACT →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 53 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(52, 211, 153, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#34d399";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(52, 211, 153, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(52,211,153,0.2) 0%, rgba(52,211,153,0.05) 100%)",
                          border: "1px solid rgba(52,211,153,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#34d399",
                          flexShrink: 0,
                        }}
                      >
                        <Clock size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Daily Call-Sheet Telemetry
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(52,211,153,0.15)",
                        color: "#a7f3d0",
                        border: "1px solid rgba(52,211,153,0.3)",
                      }}
                    >
                      CALL-TIME PUSH
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time digital daily call-sheets, actor pickup schedules, vanity van allocations, hospital emergency routes, and WhatsApp read-receipt telemetry.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Day 14 of 42
                  </span>
                  <button
                    onClick={() => setIsCallSheetOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW CALL-SHEET →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 54 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(245, 158, 11, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f59e0b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)",
                          border: "1px solid rgba(245,158,11,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f59e0b",
                          flexShrink: 0,
                        }}
                      >
                        <Receipt size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Per Diem &amp; Conveyance OCR
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: "#fde68a",
                        border: "1px solid rgba(245,158,11,0.3)",
                      }}
                    >
                      INSTANT UPI
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Automated fuel, Uber/Ola cab, and daily food allowance OCR scanning with GST auto-validation and same-day UPI escrow disbursement.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    GST Tax Verified
                  </span>
                  <button
                    onClick={() => setIsExpenseOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CLAIM REIMBURSEMENT →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 55 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(56, 189, 248, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#38bdf8";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(56, 189, 248, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(56,189,248,0.2) 0%, rgba(56,189,248,0.05) 100%)",
                          border: "1px solid rgba(56,189,248,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#38bdf8",
                          flexShrink: 0,
                        }}
                      >
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Minor Work Permit &amp; Tutor
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(56,189,248,0.15)",
                        color: "#bae6fd",
                        border: "1px solid rgba(56,189,248,0.3)",
                      }}
                    >
                      5-HR CAP
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Statutory Child Labour Act compliance: 5-hour shift caps, on-set private tutor hours, child psychologist sign-off, and 50% juvenile trust escrow.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Guardian NOC Verified
                  </span>
                  <button
                    onClick={() => setIsMinorPermitOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MANAGE PERMIT →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 56 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(167, 139, 250, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#a78bfa";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(167, 139, 250, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(167,139,250,0.2) 0%, rgba(167,139,250,0.05) 100%)",
                          border: "1px solid rgba(167,139,250,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#a78bfa",
                          flexShrink: 0,
                        }}
                      >
                        <Coins size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Secondary Royalties &amp; Residuals
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(167,139,250,0.15)",
                        color: "#ddd6fe",
                        border: "1px solid rgba(167,139,250,0.3)",
                      }}
                    >
                      OTT RESIDUALS
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Transparent SVOD stream metrics, satellite broadcast syndication splits, TDS Form 16A deductions, and quarterly actor royalty disbursements.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    18.4M Stream Hours
                  </span>
                  <button
                    onClick={() => setIsResidualsOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CALCULATE RESIDUALS →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════════════════════════
              MODULE 9: AI PRODUCTION STUDIO, LOOK-TEST & PERFORMANCE INTELLIGENCE (Features 57-61)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(9, "virtual look test intimacy protocol dialect coach stunt safety star power analytics ai production studio") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(212, 175, 97, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 9 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.2em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    AI PRODUCTION STUDIO, LOOK-TEST &amp; PERFORMANCE INTELLIGENCE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f4e2b8",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    NEURAL PRE-VIZ &amp; SAFE-SET
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    margin: 0,
                  }}
                >
                  AI Wardrobe Pre-Viz &amp; Performance Safety Studio
                </h2>
                <p style={{ fontSize: "12px", color: "#8a8a9a", margin: "4px 0 0 0" }}>
                  Virtual era look-tests, closed-set intimacy coordinator governance, real-time regional dialect coaching, stunt hazard clearing, and box office bankability intelligence.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#d4af61",
                  backgroundColor: "rgba(212, 175, 97, 0.08)",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: "1px solid rgba(212, 175, 97, 0.2)",
                }}
              >
                ● 5 PRODUCTION TOOLS ONLINE
              </div>
            </div>

            {/* 5 Dedicated Standalone Cards for Module 9 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 57 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(244, 63, 94, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f43f5e";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(244, 63, 94, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(244,63,94,0.2) 0%, rgba(244,63,94,0.05) 100%)",
                          border: "1px solid rgba(244,63,94,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f43f5e",
                          flexShrink: 0,
                        }}
                      >
                        <Sparkles size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Virtual Look-Test &amp; Wardrobe
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(244,63,94,0.15)",
                        color: "#fecdd3",
                        border: "1px solid rgba(244,63,94,0.3)",
                      }}
                    >
                      ERA PRE-VIZ
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Generative costume simulation mapping actor facial meshes to 1970s retro, Mughal period royalty, tactical police armor, and cinematographer lighting rigs.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4K Cloth Simulation
                  </span>
                  <button
                    onClick={() => setIsVirtualLookTestOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SIMULATE LOOK →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 58 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(251, 113, 133, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#fb7185";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(251, 113, 133, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(251,113,133,0.2) 0%, rgba(251,113,133,0.05) 100%)",
                          border: "1px solid rgba(251,113,133,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fb7185",
                          flexShrink: 0,
                        }}
                      >
                        <Lock size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Intimacy Coordinator Protocols
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(251,113,133,0.15)",
                        color: "#fecdd3",
                        border: "1px solid rgba(251,113,133,0.3)",
                      }}
                    >
                      SAFE-SET PASS
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Closed-set governance charter, dual actor touch-point boundary agreements, modesty barriers, certified safe-word pause triggers, and whitelisted crew logs.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    CINTAA Safe-Space
                  </span>
                  <button
                    onClick={() => setIsIntimacyProtocolOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW PROTOCOLS →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 59 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(45, 212, 191, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#2dd4bf";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(45, 212, 191, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(45,212,191,0.2) 0%, rgba(45,212,191,0.05) 100%)",
                          border: "1px solid rgba(45,212,191,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#2dd4bf",
                          flexShrink: 0,
                        }}
                      >
                        <Mic size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Dialogue Dialect Coach
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(45,212,191,0.15)",
                        color: "#99f6e4",
                        border: "1px solid rgba(45,212,191,0.3)",
                      }}
                    >
                      PHONETICS AI
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time regional phonetics, vocal pitch matching, and accent authenticity scoring for Bhojpuri, Haryanvi, Hyderabadi Urdu, and Kathiawadi dialects.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    94% Native Cadence
                  </span>
                  <button
                    onClick={() => setIsDialectCoachOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    COACH DIALECT →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 60 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(251, 146, 60, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#fb923c";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(251, 146, 60, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(251,146,60,0.2) 0%, rgba(251,146,60,0.05) 100%)",
                          border: "1px solid rgba(251,146,60,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fb923c",
                          flexShrink: 0,
                        }}
                      >
                        <Flame size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Stunt &amp; Action Hazard Risk
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(251,146,60,0.15)",
                        color: "#fed7aa",
                        border: "1px solid rgba(251,146,60,0.3)",
                      }}
                    >
                      TIER 2 WIREWORK
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Action director hazard matrices, wirework load-testing certification, stunt double guild verification, and on-set advanced trauma paramedic standby.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹1 Cr Guild Insurance
                  </span>
                  <button
                    onClick={() => setIsStuntSafetyOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CLEAR STUNT →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 61 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(232, 121, 249, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#e879f9";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(232, 121, 249, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(232,121,249,0.2) 0%, rgba(232,121,249,0.05) 100%)",
                          border: "1px solid rgba(232,121,249,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#e879f9",
                          flexShrink: 0,
                        }}
                      >
                        <TrendingUp size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Box Office &amp; Star-Power Intel
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(232,121,249,0.15)",
                        color: "#f5d0fe",
                        border: "1px solid rgba(232,121,249,0.3)",
                      }}
                    >
                      BANKABILITY 88.4
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Pan-India opening day pre-sales projections, Tier 1 vs Tier 2/3 demographic retention heatmaps, and genre synergy pitch decks for film investors.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹16 Cr Day 1 Model
                  </span>
                  <button
                    onClick={() => setIsStarPowerOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ANALYZE BANKABILITY →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════════════════════════
              MODULE 10: SCRIPT & WRITING ROOM COLLABORATION SUITE (Features 62-66)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(10, "script versioning dialogue table read character arc mapping script breakdown music cue sheet collaboration") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(212, 175, 97, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 10 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.2em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    SCRIPT &amp; WRITING ROOM COLLABORATION SUITE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f4e2b8",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    SCREENPLAY INTELLIGENCE
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    margin: 0,
                  }}
                >
                  Writers Room &amp; Script Revision Operations
                </h2>
                <p style={{ fontSize: "12px", color: "#8a8a9a", margin: "4px 0 0 0" }}>
                  Colored revision page management, AI multi-voice table reads, character tension maps, 8ths-of-a-page breakdown stripboards, and IPRS music cue sheets.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#d4af61",
                  backgroundColor: "rgba(212, 175, 97, 0.08)",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: "1px solid rgba(212, 175, 97, 0.2)",
                }}
              >
                ● 5 PRODUCTION TOOLS ONLINE
              </div>
            </div>

            {/* 5 Dedicated Standalone Cards for Module 10 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 62 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#d4af61";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(212, 175, 97, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212,175,97,0.2) 0%, rgba(212,175,97,0.05) 100%)",
                          border: "1px solid rgba(212,175,97,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileCode2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Script Revision &amp; Diff Ledger
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212,175,97,0.15)",
                        color: "#f4e2b8",
                        border: "1px solid rgba(212,175,97,0.3)",
                      }}
                    >
                      COLORED PAGES
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Hollywood standard colored revision tracking (White, Blue, Pink, Yellow), real-time dialogue diff engine, and cast sides teleprompter push.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Pink Draft (Locked)
                  </span>
                  <button
                    onClick={() => setIsScriptVersioningOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VIEW REVISIONS →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 63 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(6, 182, 212, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#06b6d4";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(6, 182, 212, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.05) 100%)",
                          border: "1px solid rgba(6,182,212,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#06b6d4",
                          flexShrink: 0,
                        }}
                      >
                        <Headphones size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Dialogue Table-Read Bay
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(6,182,212,0.15)",
                        color: "#a5f3fc",
                        border: "1px solid rgba(6,182,212,0.3)",
                      }}
                    >
                      NEURAL AUDIO
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Automated script cast synthesis assigning distinct neural voice timbres to every character, with live waveform playback and pacing sliders.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4 Voices Ingested
                  </span>
                  <button
                    onClick={() => setIsTableReadOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LISTEN TABLE-READ →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 64 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(139, 92, 246, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#8b5cf6";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(139,92,246,0.05) 100%)",
                          border: "1px solid rgba(139,92,246,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#8b5cf6",
                          flexShrink: 0,
                        }}
                      >
                        <GitMerge size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Character Relationship Arc Web
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(139,92,246,0.15)",
                        color: "#c4b5fd",
                        border: "1px solid rgba(139,92,246,0.3)",
                      }}
                    >
                      TENSION WEB
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Interactive character graph mapping emotional tension, loyalty shifts, betrayal indices, and screen-time matrix across the 3-act screenplay.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    3-Act Arc Traced
                  </span>
                  <button
                    onClick={() => setIsCharacterArcOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MAP CHARACTER ARC →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 65 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(16, 185, 129, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                          border: "1px solid rgba(16,185,129,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <Split size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Script Breakdown &amp; Stripboard
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#a7f3d0",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      8THS OF A PAGE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Automated Movie Magic scene element parsing: speaking cast, background extras, props, wardrobe, and departmental cost estimates.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    3 6/8 Pages Parsed
                  </span>
                  <button
                    onClick={() => setIsScriptBreakdownOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN STRIPBOARD →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 66 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(236, 72, 153, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#ec4899";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(236, 72, 153, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(236,72,153,0.2) 0%, rgba(236,72,153,0.05) 100%)",
                          border: "1px solid rgba(236,72,153,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ec4899",
                          flexShrink: 0,
                        }}
                      >
                        <Music2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Music &amp; Score Cue Sheets
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(236,72,153,0.15)",
                        color: "#fbcfe8",
                        border: "1px solid rgba(236,72,153,0.3)",
                      }}
                    >
                      IPRS CLEARANCE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Frame-accurate timecode cue sheets for background scores, song sync licenses, lyricist royalty splits, and CBFC censor music manifests.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    38 Cues Logged
                  </span>
                  <button
                    onClick={() => setIsMusicCueOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SYNC CUE SHEET →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ════════════════════════════════════════════════════════════════════════
              MODULE 11: POST-PRODUCTION, VFX & SCREENING ROOM SUITE (Features 67-71)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ════════════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(11, "vfx tracking color grade lut adr studio censor compliance screening room drm post-production") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(212, 175, 97, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 11 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                paddingBottom: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      letterSpacing: "0.2em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    POST-PRODUCTION, VFX &amp; SCREENING ROOM SUITE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f4e2b8",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    DCI &amp; FORENSIC SCREENING
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "0.02em",
                    margin: 0,
                  }}
                >
                  Post-Production, Color Science &amp; Executive Screening
                </h2>
                <p style={{ fontSize: "12px", color: "#8a8a9a", margin: "4px 0 0 0" }}>
                  VFX on-set camera telemetry, 3D ACES LUT pipelines, ADR lip-sync dubbing bays, statutory CBFC censor cut tracking, and forensic DRM screening rooms.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#d4af61",
                  backgroundColor: "rgba(212, 175, 97, 0.08)",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: "1px solid rgba(212, 175, 97, 0.2)",
                }}
              >
                ● 5 PRODUCTION TOOLS ONLINE
              </div>
            </div>

            {/* 5 Dedicated Standalone Cards for Module 11 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 67 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(132, 204, 22, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#84cc16";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(132, 204, 22, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(132,204,22,0.2) 0%, rgba(132,204,22,0.05) 100%)",
                          border: "1px solid rgba(132,204,22,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#84cc16",
                          flexShrink: 0,
                        }}
                      >
                        <Crosshair size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          VFX Marker &amp; Matchmove
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(132,204,22,0.15)",
                        color: "#d9f99d",
                        border: "1px solid rgba(132,204,22,0.3)",
                      }}
                    >
                      3D TRACKING
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    On-set camera matchmove telemetry, lens distortion maps, 360° HDRI chrome ball probes, and facial marker tracking datasets.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Cooke /i Anamorphic
                  </span>
                  <button
                    onClick={() => setIsVfxTrackingOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LOG VFX DATA →
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 68 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(249, 115, 22, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f97316";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(249, 115, 22, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(249,115,22,0.2) 0%, rgba(249,115,22,0.05) 100%)",
                          border: "1px solid rgba(249,115,22,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f97316",
                          flexShrink: 0,
                        }}
                      >
                        <Palette size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Color Grade LUT &amp; ACEScc
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(249,115,22,0.15)",
                        color: "#fed7aa",
                        border: "1px solid rgba(249,115,22,0.3)",
                      }}
                    >
                      DCI-P3 GAMUT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Academy Color Encoding (ACES) pipeline, 65-point 3D film print emulation LUTs (Kodak 2383, Fuji Eterna), and Color Decision List (CDL) exports.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ACEScc Log Transform
                  </span>
                  <button
                    onClick={() => setIsColorGradeLutOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CALIBRATE LUT →
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 69 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(59, 130, 246, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#3b82f6";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(59,130,246,0.05) 100%)",
                          border: "1px solid rgba(59,130,246,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#3b82f6",
                          flexShrink: 0,
                        }}
                      >
                        <Mic2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Foley &amp; ADR Dubbing Bay
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(59,130,246,0.15)",
                        color: "#bfdbfe",
                        border: "1px solid rgba(59,130,246,0.3)",
                      }}
                    >
                      LIP-SYNC ADR
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Automated Dialogue Replacement studio with 3-pip audio countdown guide, elastic audio waveform match, and Pro Tools AAF session bundling.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    98.6% Sync Score
                  </span>
                  <button
                    onClick={() => setIsAdrStudioOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    RECORD ADR TAKE →
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 70 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(239, 68, 68, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#ef4444";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(239, 68, 68, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.05) 100%)",
                          border: "1px solid rgba(239,68,68,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ef4444",
                          flexShrink: 0,
                        }}
                      >
                        <Stamp size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          CBFC Censor Certification Hub
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(239,68,68,0.15)",
                        color: "#fca5a5",
                        border: "1px solid rgba(239,68,68,0.3)",
                      }}
                    >
                      UA 16+ RATED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Central Board of Film Certification (CBFC) compliance: anti-smoking slate generators, audio mute tracking, and statutory Form VIII dossiers.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Form VIII Certified
                  </span>
                  <button
                    onClick={() => setIsCensorComplianceOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    AUDIT CENSOR CUTS →
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 71 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(99, 102, 241, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#6366f1";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(99,102,241,0.05) 100%)",
                          border: "1px solid rgba(99,102,241,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#6366f1",
                          flexShrink: 0,
                        }}
                      >
                        <Tv2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Executive Screening Room &amp; DRM
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(99,102,241,0.15)",
                        color: "#c7d2fe",
                        border: "1px solid rgba(99,102,241,0.3)",
                      }}
                    >
                      FORENSIC DRM
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Secure studio executive preview screener with dynamic viewer name/IP forensic watermarking, anti-screen capture DRM, and viewing audit logs.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    HDCP 2.2 Shielded
                  </span>
                  <button
                    onClick={() => setIsScreeningRoomOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ENTER SCREENING →
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════════
              MODULE 12: VIRTUAL PRODUCTION, ICVFX & ON-SET DIT ENGINEERING (Features 72-73)
              2 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px", display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(12, "led wall icvfx unreal stage sync dit live color grading video assist hub virtual production") ? "block" : "none",
              padding: "24px",
              borderRadius: "22px",
              background: "linear-gradient(180deg, rgba(6, 182, 212, 0.05) 0%, rgba(13, 13, 22, 0.9) 100%)",
              border: "1px solid rgba(6, 182, 212, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
            }}
          >
            {/* Module 12 Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "20px",
                paddingBottom: "16px",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "4px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      letterSpacing: "0.15em",
                      color: "#06b6d4",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    VIRTUAL PRODUCTION &amp; ON-SET DIT SUITE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(6, 182, 212, 0.15)",
                      color: "#a5f3fc",
                      border: "1px solid rgba(6, 182, 212, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    ICVFX & ON-SET ENGINEERING
                  </span>
                </div>
                <h2
                  className="font-cinema"
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.01em",
                    margin: 0,
                  }}
                >
                  Virtual Production, In-Camera VFX & On-Set DIT Engineering
                </h2>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#8e8e9e",
                    margin: "4px 0 0 0",
                  }}
                >
                  High-density LED volumes with Unreal Engine nDisplay cluster genlock sync, optical camera frustum tracking, Pomfort Livegrade CDL calibration, and Silverstack checksum offload.
                </p>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "#06b6d4",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(6, 182, 212, 0.08)",
                  border: "1px solid rgba(6, 182, 212, 0.25)",
                }}
              >
                ★ 2 CALIBRATED ON-SET TOOLS
              </div>
            </div>

            {/* 2 Dedicated Standalone Cards for Module 12 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 72 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(6, 182, 212, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#06b6d4";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(6, 182, 212, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0.05) 100%)",
                          border: "1px solid rgba(6,182,212,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#06b6d4",
                          flexShrink: 0,
                        }}
                      >
                        <Layers size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          LED Wall ICVFX & Unreal Stage Sync
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(6,182,212,0.15)",
                        color: "#a5f3fc",
                        border: "1px solid rgba(6,182,212,0.3)",
                      }}
                    >
                      NDISPLAY GENLOCK
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    High-density LED volume in-camera visual effects with Unreal Engine 5 nDisplay cluster orchestration, optical camera tracking, and real-time frustum parallax sync.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    PTP 24.00fps Locked
                  </span>
                  <button
                    onClick={() => setIsIcvfxStageOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    CALIBRATE STAGE ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 73 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(245, 158, 11, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f59e0b";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)",
                          border: "1px solid rgba(245,158,11,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f59e0b",
                          flexShrink: 0,
                        }}
                      >
                        <SlidersHorizontal size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          DIT Live Color Grading &amp; Video Assist Hub
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: "#fde68a",
                        border: "1px solid rgba(245,158,11,0.3)",
                      }}
                    >
                      LIVEGRADE &amp; QTAKE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    On-set DIT cart station with multi-cam wireless video ingest, Pomfort Livegrade ASC CDL calibration, QTAKE instant video assist, and Silverstack checksum offload verification.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    xxHash64 Verified
                  </span>
                  <button
                    onClick={() => setIsDitLiveGradeOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH DIT CART ➔
                  </button>
                </div>
              </div>
            </div>
          </section>


          {/* ══════════════════════════════════════════════════════════════
              MODULE 13: THEATRICAL DISTRIBUTION, BOX OFFICE & OTT SYNDICATION SUITE (Features 74-78)
              5 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              borderRadius: "24px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(13, "dci cinema package kdm encryption ott licensing escrow box office predictive theatrical campaign film festival awards manager") ? "block" : "none",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 13 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "#d4af61",
                      fontFamily: "monospace",
                    }}
                  >
                    THEATRICAL DISTRIBUTION &amp; OTT SUITE
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      padding: "3px 10px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(16, 185, 129, 0.15)",
                      color: "#6ee7b7",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      fontWeight: 600,
                    }}
                  >
                    FEATURES 74-78 ACTIVE
                  </span>
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: "8px 0 4px 0",
                  letterSpacing: "0.02em",
                }}
              >
                Theatrical Distribution, Box Office &amp; Global Syndication
              </h2>
              <p style={{ fontSize: "13px", color: "#8a8a9a", margin: 0, maxWidth: "780px" }}>
                Enterprise cinema packaging suite covering DCI DCP master creation with KDM encryption, multi-territory OTT licensing waterfalls, real-time multiplex occupancy analytics, publicity vaults, and international festival submissions.
              </p>
            </div>

            {/* 5 Dedicated Standalone Cards for Module 13 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 74 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(16, 185, 129, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#10b981";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                          border: "1px solid rgba(16,185,129,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <Film size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          DCI Cinema Package &amp; KDM Encryption
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#6ee7b7",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      SMPTE DCI 429
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    SMPTE 429 compliant DCI packaging with JPEG 2000 picture tracks, 24-bit 96kHz 5.1/7.1 LPCM and Dolby Atmos routing, and RSA-2048 theatrical KDM projection keys.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    PVR INOX / IMAX Ready
                  </span>
                  <button
                    onClick={() => setIsDcpPackagingOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    BUILD DCI PACKAGE ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 75 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(168, 85, 247, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#a855f7";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(168, 85, 247, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(168,85,247,0.05) 100%)",
                          border: "1px solid rgba(168,85,247,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#a855f7",
                          flexShrink: 0,
                        }}
                      >
                        <Tv size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Multi-Territory OTT Licensing &amp; Escrow
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(168,85,247,0.15)",
                        color: "#e9d5ff",
                        border: "1px solid rgba(168,85,247,0.3)",
                      }}
                    >
                      MINIMUM GUARANTEE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Territory rights management across Netflix, Prime Video, Hotstar, and Zee5 with non-refundable Minimum Guarantee (MG) modeling and smart banking escrow waterfall disbursement.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    8-Week Theatrical Holdback
                  </span>
                  <button
                    onClick={() => setIsOttLicensingOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MODEL OTT ESCROW ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 76 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(234, 179, 8, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#eab308";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(234, 179, 8, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(234,179,8,0.2) 0%, rgba(234,179,8,0.05) 100%)",
                          border: "1px solid rgba(234,179,8,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#eab308",
                          flexShrink: 0,
                        }}
                      >
                        <TrendingUp size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Box Office Predictive &amp; Occupancy
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(234,179,8,0.15)",
                        color: "#fef08a",
                        border: "1px solid rgba(234,179,8,0.3)",
                      }}
                    >
                      TRADE VERIFIED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time theatrical occupancy analytics and advance ticket booking velocity tracking across Mumbai, Delhi-UP, and Nizam circuits with neural net box office projections.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Live EDI Ingest Active
                  </span>
                  <button
                    onClick={() => setIsBoxOfficeTrackerOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    TRACK BOX OFFICE ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 77 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(244, 63, 94, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#f43f5e";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(244, 63, 94, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(244,63,94,0.2) 0%, rgba(244,63,94,0.05) 100%)",
                          border: "1px solid rgba(244,63,94,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f43f5e",
                          flexShrink: 0,
                        }}
                      >
                        <Megaphone size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Theatrical Marketing &amp; Influencer Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(244,63,94,0.15)",
                        color: "#fecdd3",
                        border: "1px solid rgba(244,63,94,0.3)",
                      }}
                    >
                      DRM WATERMARKED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Multi-format outdoor print key art, 16:9 trailer &amp; 9:16 vertical reel reframing, and anti-piracy forensic watermarked screener token generation for entertainment critics.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    48h Press Embargo
                  </span>
                  <button
                    onClick={() => setIsTheatricalCampaignOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    DEPLOY CAMPAIGN ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 78 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(99, 102, 241, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#6366f1";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.28)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(99,102,241,0.05) 100%)",
                          border: "1px solid rgba(99,102,241,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#6366f1",
                          flexShrink: 0,
                        }}
                      >
                        <Trophy size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Film Festival &amp; Awards Manager
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(99,102,241,0.15)",
                        color: "#c7d2fe",
                        border: "1px solid rgba(99,102,241,0.3)",
                      }}
                    >
                      FIAPF A-LIST JURY
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    A-List festival submissions manager (Cannes, Venice, Toronto, Busan, IFFI Goa) with SMPTE 428-7 multilingual timed-text subtitle mastering and secure jury screener tokens.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    World Premiere Eligible
                  </span>
                  <button
                    onClick={() => setIsFilmFestivalManagerOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ENTER FESTIVAL ➔
                  </button>
                </div>              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 14: BACKGROUND CASTING, ON-SET CONTINUITY & WRAP PAYROLL SUITE (Features 79, 80, 81)
              3 Dedicated Standalone Feature Cards (Completely Unmerged & Well-Structured)
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(14, "bulk crowd atmosphere casting wardrobe continuity visual matcher daily wrap payroll upi minor child welfare specialty stunt precision roster") ? "block" : "none",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 14 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "#d4af61",
                      fontFamily: "monospace",
                    }}
                  >
                    BACKGROUND CASTING, CONTINUITY &amp; WRAP PAYROLL
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "10px",
                      fontFamily: "monospace",
                      padding: "3px 10px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(16, 185, 129, 0.15)",
                      color: "#6ee7b7",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                      fontWeight: 600,
                    }}
                  >
                    5 ON-SET TOOLS ACTIVE
                  </span>
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: "8px 0 4px 0",
                  letterSpacing: "0.02em",
                }}
              >
                Crowd Atmosphere, Wardrobe Continuity &amp; Wrap Settlement
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#a0a0b0",
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                End-to-end background casting dispatch, AI costume and distress delta continuity matching, and CINTAA-compliant instant UPI wrap payroll settlement.
              </p>
            </div>

            {/* Standalone Cards Grid for Module 14 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 79 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(15, 15, 24, 0.6)",
                  border: "1px solid rgba(16, 185, 129, 0.25)",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
                          border: "1px solid rgba(16,185,129,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#10b981",
                          flexShrink: 0,
                        }}
                      >
                        <Users size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Bulk Crowd &amp; Atmosphere Casting
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(16,185,129,0.15)",
                        color: "#6ee7b7",
                        border: "1px solid rgba(16,185,129,0.3)",
                      }}
                    >
                      500+ DISPATCH
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Mass background performer dispatch for stadium, wedding, and period action scenes with demographic quota management, geofenced WhatsApp alerts, and digital QR gate passes.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    QR Gate Verified
                  </span>
                  <button
                    onClick={() => setIsBulkCrowdOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    DISPATCH CROWD ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 80 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(15, 15, 24, 0.6)",
                  border: "1px solid rgba(168, 85, 247, 0.25)",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(168,85,247,0.05) 100%)",
                          border: "1px solid rgba(168,85,247,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#c084fc",
                          flexShrink: 0,
                        }}
                      >
                        <Camera size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Wardrobe Continuity &amp; Visual Matcher
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(168,85,247,0.15)",
                        color: "#e9d5ff",
                        border: "1px solid rgba(168,85,247,0.3)",
                      }}
                    >
                      AI DELTA SCAN
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Multi-day shoot wardrobe continuity tracker with AI delta vision analysis for facial stubble, blood splatter geometry, costume distress levels, and script supervisor sign-off.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    99.1% Vision Tolerance
                  </span>
                  <button
                    onClick={() => setIsWardrobeContinuityOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VERIFY CONTINUITY ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 81 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(15, 15, 24, 0.6)",
                  border: "1px solid rgba(245, 158, 11, 0.25)",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(245,158,11,0.05) 100%)",
                          border: "1px solid rgba(245,158,11,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#fbbf24",
                          flexShrink: 0,
                        }}
                      >
                        <CreditCard size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Daily Wrap Payroll &amp; Settlement
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(245,158,11,0.15)",
                        color: "#fef08a",
                        border: "1px solid rgba(245,158,11,0.3)",
                      }}
                    >
                      CINTAA COMPLIANT
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Instant wrap-hour attendance audit, 1.5x overtime multiplier calculator, night meal allowance processing, and 1-click batch UPI escrow disbursement with zero payment arrears.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Instant UPI Wraparound
                  </span>                  <button
                    onClick={() => setIsDailyWrapPayrollOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SETTLE WRAP PAY ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 82 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(15, 15, 24, 0.6)",
                  border: "1px solid rgba(20, 184, 166, 0.25)",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(20,184,166,0.2) 0%, rgba(20,184,166,0.05) 100%)",
                          border: "1px solid rgba(20,184,166,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#2dd4bf",
                          flexShrink: 0,
                        }}
                      >
                        <HeartHandshake size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Minor Artist Chaperone &amp; Child Welfare
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(20,184,166,0.15)",
                        color: "#99f6e4",
                        border: "1px solid rgba(20,184,166,0.3)",
                      }}
                    >
                      POCSO CERTIFIED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Child performer welfare compliance suite with statutory state labor permits, certified guardian and chaperone check-ins, mandatory 2h on-set schooling, and a strict 4-hour camera cap.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4h Max Shift Cap
                  </span>
                  <button
                    onClick={() => setIsMinorWelfareOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    AUDIT CHILD WELFARE ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 83 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(15, 15, 24, 0.6)",
                  border: "1px solid rgba(239, 68, 68, 0.25)",
                  padding: "22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.3s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.05) 100%)",
                          border: "1px solid rgba(239,68,68,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f87171",
                          flexShrink: 0,
                        }}
                      >
                        <Flame size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Specialty Stunt &amp; Precision Roster
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(239,68,68,0.15)",
                        color: "#fca5a5",
                        border: "1px solid rgba(239,68,68,0.3)",
                      }}
                    >
                      MSAA GUILD INSURED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    On-demand booking for precision car chase drivers, high fall specialists, wire martial artists, and fire burns with MSAA licenses and ₹1 Crore instant hazard medical underwriting.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹1 Cr Stunt Cover
                  </span>
                  <button
                    onClick={() => setIsSpecialtyStuntOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    BOOK STUNT TALENT ➔
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 15: MUSIC, DOLBY ATMOS SOUNDSTAGE & FILM SCORE PUBLISHING (Features 84-88)
              5 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(15, "orchestral score live soundstage daw stems dolby atmos spatial audio panning soundtrack licensing iprs royalties lyric voice timbre matcher foley ambisonic sound effects") ? "block" : "none",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 15 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      letterSpacing: "0.15em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    MUSIC, DOLBY ATMOS &amp; SOUNDSTAGE
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f7e7c4",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    THEATRICAL AUDIO SUITE
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#d4af61",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(212, 175, 97, 0.08)",
                    border: "1px solid rgba(212, 175, 97, 0.25)",
                  }}
                >
                  ● 5 SOUND &amp; SCORING TOOLS ACTIVE
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                Film Score Orchestration, Dolby Atmos 3D &amp; Soundtrack Publishing
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#8e8e9e",
                  margin: "4px 0 0 0",
                }}
              >
                Live soundstage multi-track stem ingesting, 128-object Dolby Atmos spatial panning, IPRS royalty publishing escrow, and multilingual lyric timbre matching.
              </p>
            </div>

            {/* 5 Cards for Module 15 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 84 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Music size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Orchestral Score &amp; Live Soundstage Session Recorder
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      96KHZ PRO TOOLS HDX
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    64-piece live orchestral recording logger with conductor timecode lock, multi-stem DAW tracking, and SMPTE picture lock cue sheet exports.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    48-Track Live Stem Ingest
                  </span>
                  <button
                    onClick={() => setIsOrchestralScoreOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH SOUNDSTAGE ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 85 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Headphones size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Dolby Atmos 7.1.4 / 9.1.6 Spatial Audio Mixer
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      ADM BWF MASTERING
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    3D acoustic bed and 128 dynamic sound object panning coordinator with theatrical LKFS dialogue gating and SMPTE 2067-201 interoperability.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    128 Positional Objects
                  </span>
                  <button
                    onClick={() => setIsDolbyAtmosSpatialOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    PAN SPATIAL AUDIO ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 86 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileText size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Soundtrack Licensing, IPRS &amp; Cue-Sheet Publishing
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      CISAC / IPRS VERIFIED
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Statutory 50:50 composer-lyricist royalty waterfall accounting with smart banking escrow guarantees, worldwide sync rights, and CISAC cue sheets.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹1.75 Cr Escrow Locked
                  </span>
                  <button
                    onClick={() => setIsSoundtrackLicensingOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    PUBLISH SOUNDTRACK ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 87 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Mic size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Lyric Adaptation &amp; Singer Voice Matcher
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      METRIC METER SYNC
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Syllable stress matching for Pan-India dubs across Tamil, Telugu, and Kannada with AI acoustic vocal timbre vectoring and guild singer bookings.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    97.4% Timbre Fidelity
                  </span>
                  <button
                    onClick={() => setIsVocalTimbreMatcherOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MATCH DUB VOCALIST ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 88 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Volume2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Foley &amp; High-Resolution Ambisonic Sound Bank
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      360° SPHERICAL UCS
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    2nd-order Ambisonics B-format field captures and tactile physical prop foley logging with Universal Category System metadata and sub-frame sync.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    240 Verified Spot Cues
                  </span>
                  <button
                    onClick={() => setIsFoleyAmbisonicsOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    BROWSE FOLEY BANK ➔
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 16: INTERNATIONAL CO-PRODUCTION, TAX CREDITS & FOREIGN DISTRIBUTION (Features 89-93)
              5 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(16, "international film commission tax rebate incentive calculator ata carnet camera customs logistics foreign cast crew visa work permit multi-language subtitles dub qc global sales agent film market territory rights") ? "block" : "none",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 16 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      letterSpacing: "0.15em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    GLOBAL CO-PRODUCTION &amp; TAX CREDITS
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f7e7c4",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    INTERNATIONAL COMMISSIONS
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#d4af61",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(212, 175, 97, 0.08)",
                    border: "1px solid rgba(212, 175, 97, 0.25)",
                  }}
                >
                  ● 6 CO-PRODUCTION &amp; BOND TOOLS ACTIVE
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                International Co-Production, Tax Credits &amp; Foreign Market Vault
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#8e8e9e",
                  margin: "4px 0 0 0",
                }}
              >
                BFI and Abu Dhabi cash rebate modeling, ATA Carnet camera logistics, foreign HOD expedited visa petitions, and Marché du Film Cannes territory sales.
              </p>
            </div>

            {/* 5 Cards for Module 16 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 89 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Landmark size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Film Commission Tax Rebate &amp; Incentive Calculator
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      BFI / ABU DHABI 30%
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Real-time cash rebate modeling across UK 25.5%, UAE 30%, Georgia USA, and New Zealand with statutory cultural test points and KPMG audit dossiers.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹3.06 Cr Cash Inflow
                  </span>
                  <button
                    onClick={() => setIsTaxRebateCalcOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MODEL TAX REBATE ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 90 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Camera size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          ATA Carnet &amp; Gear Logistics Customs Clearance
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      FICCI BONDED PASS
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Itemized serial number manifests for ARRI and Cooke lenses with FICCI customs surety bonds, flight case tracking, and IATA battery certifications.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹4.85 Cr Gear Bonded
                  </span>
                  <button
                    onClick={() => setIsAtaCarnetLogisticsOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    GENERATE CARNET ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 91 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <UserCheck size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Foreign Cast &amp; Crew Visa / Work Permit Fast-Track
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      MIB &amp; FRRO EXPEDITE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Indian Film Visa (F-Category) consular filing for international DPs and wire riggers with Ministry of I&amp;B shoot clearances and trade union NOC endorsements.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    14 Passports Cleared
                  </span>
                  <button
                    onClick={() => setIsForeignCrewVisaOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    EXPEDITE VISAS ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 92 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Languages size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Multi-Language AI Subtitling &amp; Dubbing Master Verifier
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      NETFLIX 17-CPS QC
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    SMPTE-TT 18-language timed text validation with strict 17 CPS reading speed caps, bottom-center alignment rules, and idiom localization audits.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    18 Streams Zero-Defect
                  </span>
                  <button
                    onClick={() => setIsSubtitleDubQcOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    VERIFY SUBTITLES ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 93 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Globe2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Global Sales Agent &amp; Film Market Territory Rights Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      CANNES &amp; EFM SALES
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Territory rights matrix for Cannes Marché and EFM Berlinale with minimum guarantee escrow contracts, 12.5% sales commission ledger, and delivery holdbacks.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    $5.88M Pre-Sales Escrow
                  </span>
                  <button
                    onClick={() => setIsFilmMarketSalesOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    ACCESS RIGHTS VAULT ➔
                  </button>
                </div>
              </div>

              {/* CARD 6: FEATURE 94 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Film Completion Guarantor &amp; Bond Escrow Monitor
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      FFI BONDED COVER
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Statutory completion guarantee underwriting with ₹45 Cr strike price backstop, 10% dual-signature contingency release, and takeover triggers.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹45 Cr Backstopped
                  </span>
                  <button
                    onClick={() => setIsCompletionGuarantorOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    MONITOR BOND ESCROW ➔
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 17: FRANCHISE CANON, ANTI-PIRACY SECURITY & ARCHIVAL PRESERVATION (Features 95-97)
              3 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(17, "forensic screener pixel dna watermark anti-piracy drm leak tracing archival 35mm 70mm film restoration photochemical grain lto-9 scan franchise canon bible multiverse timeline lore transmedia") ? "block" : "none",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 17 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      letterSpacing: "0.15em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    FRANCHISE CANON, ANTI-PIRACY &amp; PRESERVATION
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f7e7c4",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    SECURITY &amp; HERITAGE VAULT
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#d4af61",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(212, 175, 97, 0.08)",
                    border: "1px solid rgba(212, 175, 97, 0.25)",
                  }}
                >
                  ● 3 ENTERPRISE STUDIO TOOLS ACTIVE
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                Franchise Canon, Anti-Piracy Security &amp; Archival Preservation Suite
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#8e8e9e",
                  margin: "4px 0 0 0",
                }}
              >
                Zero-trust forensic watermarking with leak tracing, 4K/8K photochemical film restoration with LTO-9 archival packaging, and transmedia cinematic universe canon management.
              </p>
            </div>

            {/* 3 Cards for Module 17 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 95 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <ShieldAlert size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Zero-Trust Forensic Screener &amp; Watermark Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      PIXEL DNA WATERMARK
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Imperceptible steganographic watermarking, HDCP 2.3 hardware screen blanking, time-bombed 24-48h access tokens, and automated leak origin probe.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Zero-Trust Encrypted
                  </span>
                  <button
                    onClick={() => setIsForensicScreenerOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    GENERATE WATERMARKED SCREENER ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 96 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Sparkles size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          4K/8K Archival Film Restoration &amp; Stock Preserver
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      FIAF LTO-9 ARCHIVE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    35mm/70mm photochemical DPX ingest, neural dust/tramline scratch inpainting, cyan/magenta dye fading recovery, Kodak 5219 grain synthesis, and FIAF LTO-9 vault packaging.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    4K DPX Uncompressed
                  </span>
                  <button
                    onClick={() => setIsFilmRestorationOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH RESTORATION SUITE ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 97 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Globe2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Transmedia Franchise Canon &amp; Multiverse Bible Engine
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      STUDIO CANON LORE
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Cinematic universe timeline continuity across prequels/sequels, character age and physical scar tracking, lore paradox gatekeeper, and transmedia licensing manifests.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Coherent Multiverse
                  </span>
                  <button
                    onClick={() => setIsFranchiseCanonOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    OPEN FRANCHISE BIBLE ➔
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 18: SMART LEGAL ESIGN, DIT MEDIA OFFLOAD & REVENUE WATERFALL (Features 98-101)
              4 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          <section
            style={{
              marginBottom: "36px",
              display: (activePortalTab === "director_suite" || activePortalTab === "all") && isModuleVisible(18, "cryptographic pki esign smart contract digital signature sha-256 qr tamper proof camera mag media offload dit checksum xxhash64 raw mhl global territory sales revenue waterfall cama recoupment mg minimum guarantee dialogue punch-up screenplay subtext sentiment script polish revision exposition") ? "block" : "none",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 16, 0.75)",
              border: "1px solid rgba(212, 175, 97, 0.25)",
              padding: "28px",
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 18 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      letterSpacing: "0.15em",
                      color: "#d4af61",
                      textTransform: "uppercase",
                      fontWeight: 700,
                    }}
                  >
                    SMART LEGAL, DIT &amp; WATERFALL
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      backgroundColor: "rgba(212, 175, 97, 0.15)",
                      color: "#f7e7c4",
                      border: "1px solid rgba(212, 175, 97, 0.3)",
                      padding: "1px 8px",
                      borderRadius: "999px",
                      fontFamily: "monospace",
                    }}
                  >
                    101ST MILESTONE SUITE
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#d4af61",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    backgroundColor: "rgba(212, 175, 97, 0.08)",
                    border: "1px solid rgba(212, 175, 97, 0.25)",
                  }}
                >
                  ● 4 ENTERPRISE STUDIO TOOLS ACTIVE
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: 0,
                }}
              >
                Smart Cryptographic Legal, DIT Media Offload &amp; Global Revenue Waterfall Suite
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#8e8e9e",
                  margin: "4px 0 0 0",
                }}
              >
                Zero-fee cryptographic PKI smart contracts with tamper-proof QR audit certificates, ASC-MHL camera card offload with xxHash64 verification, and international territory sales waterfall recoupment modeling.
              </p>
            </div>

            {/* 3 Cards for Module 18 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 98 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileSignature size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Cryptographic PKI eSign &amp; Tamper-Proof Smart Contract Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      FREE CRYPTO ESIGN
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    100% free open cryptographic signing with WebCrypto SHA-256 asymmetric hashing, 2FA OTP signer verification, handwritten calligraphy pad, and court-admissible QR audit certificate.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    ₹0 Fee Sealed Vault
                  </span>
                  <button
                    onClick={() => setIsCryptographicEsignOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SIGN WITH CRYPTO SEAL ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 99 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <HardDrive size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          DIT Camera Mag Offload &amp; Checksum Verification Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      ASC-MHL CHECKSUM
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Multi-destination cascaded card offload with xxHash64 bit-perfect verification, Cooke /i lens metadata inspection, LogC4 false-color clipping QC, and camera mag wipe clearance.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Zero Bit Corruption
                  </span>
                  <button
                    onClick={() => setIsCameraMediaOffloadOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH DIT OFFLOAD ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 100 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Coins size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Global Film Territory Sales &amp; Revenue Waterfall Ledger
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      CAMA WATERFALL
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Territory-by-territory minimum guarantees (MGs), senior debt priority recoupment, DTAA foreign withholding tax relief, and producer net profit pool CAMA distribution schedules.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    $18.2M MGs Booked
                  </span>
                  <button
                    onClick={() => setIsGlobalTerritoryWaterfallOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    RECOUPMENT WATERFALL ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 101 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Wand2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Screenplay Dialogue Punch-Up &amp; Subtext Sentiment Studio
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                      }}
                    >
                      SUBTEXT PUNCH-UP
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "#9a9aa8",
                      lineHeight: 1.6,
                      margin: "0 0 18px 0",
                    }}
                  >
                    Scene-by-scene subtext heatmap analysis, exposition purging, regional dialect and idiom cadence tuning, and side-by-side screenplay revisions.
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Subtext: 94/100 Elite
                  </span>
                  <button
                    onClick={() => setIsDialoguePunchUpOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    PUNCH UP SCREENPLAY ➔
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* ══════════════════════════════════════════════════════════════
              MODULE 19: AI VIRTUAL PRODUCTION, METAVERSE AUDITION & POST-THEATRICAL MONETIZATION (Features 102-106)
              5 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          {(activePortalTab === "director_suite" || activePortalTab === "all") &&
           isModuleVisible(19, "virtual production nerf gaussian splat intimacy stunt safety navarasa micro-expression tension heatmap ott vmaf color fidelity merchandising ancillary rights bgmi gaming") && (
          <section
            style={{
              marginBottom: "36px",
              padding: "28px",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 18, 0.7)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 19 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: 700,
                      color: "#d4af61",
                      backgroundColor: "rgba(212, 175, 97, 0.12)",
                      border: "1px solid rgba(212, 175, 97, 0.35)",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    MODULE 19
                  </span>
                  <span style={{ fontSize: "12px", color: "#606070", fontFamily: "monospace" }}>
                    FEATURES #102 – #106
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#4ade80",
                      backgroundColor: "rgba(74, 222, 128, 0.12)",
                      border: "1px solid rgba(74, 222, 128, 0.3)",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      fontFamily: "monospace",
                      fontWeight: 600,
                    }}
                  >
                    ● 5 SUITE TOOLS ACTIVE
                  </span>
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: "0 0 6px 0",
                }}
              >
                AI Virtual Production, Metaverse Audition &amp; Post-Theatrical Monetization
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#9ca3af",
                  margin: 0,
                  maxWidth: "880px",
                  lineHeight: "1.5",
                }}
              >
                NeRF &amp; 3D Gaussian Splatting location scout studios, automated CINTAA intimacy &amp; pyrotechnic stunt safety blueprints, Navarasa affective micro-expression heatmaps, dynamic Indian OTT VMAF color stream certifiers, and global ancillary IP merchandising licensing.
              </p>
            </div>

            {/* 5 Cards for Module 19 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 102 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Compass size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          NeRF &amp; 3D Gaussian Splatting Virtual Location Scout
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 102
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Reconstruct heritage Indian filming locations via drone photogrammetry &amp; LiDAR point clouds. Simulates real solar shadow trajectories and exports camera frustum matrices to Unreal Engine 5.4 LED stages.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    60fps Volumetric Splat
                  </span>
                  <button
                    onClick={() => setIsNerfLocationScoutOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH SCOUT STUDIO ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 103 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(239, 68, 68, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0.05) 100%)",
                          border: "1px solid rgba(239, 68, 68, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f87171",
                          flexShrink: 0,
                        }}
                      >
                        <HeartHandshake size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Intimacy &amp; Stunt Choreography Safety Blueprint
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(239, 68, 68, 0.15)",
                        color: "#fca5a5",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 103
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    CINTAA-compliant touch boundary mapping, modesty garment logs, mechanical wire load tension safety factors, pyrotechnic exclusion radii, and hospital emergency trauma corridors.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    CINTAA Certified
                  </span>
                  <button
                    onClick={() => setIsIntimacyStuntSafetyOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(239, 68, 68, 0.2)",
                      borderColor: "rgba(239, 68, 68, 0.5)",
                      color: "#fca5a5",
                    }}
                  >
                    CHOREOGRAPH SAFETY ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 104 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(168, 85, 247, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(168, 85, 247, 0.05) 100%)",
                          border: "1px solid rgba(168, 85, 247, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#c084fc",
                          flexShrink: 0,
                        }}
                      >
                        <Brain size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Micro-Expression &amp; Dramatic Tension Heatmap
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(168, 85, 247, 0.15)",
                        color: "#e9d5ff",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 104
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    FACS muscle action unit classification and classical Navarasa emotional decomposition. Discovers authentic subtext through micro-saccades, pupil dilation, and vocal micro-tremors during audition takes.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Navarasa Affective AI
                  </span>
                  <button
                    onClick={() => setIsMicroExpressionOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(168, 85, 247, 0.2)",
                      borderColor: "rgba(168, 85, 247, 0.5)",
                      color: "#e9d5ff",
                    }}
                  >
                    ANALYZE SUBTEXT ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 105 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(59, 130, 246, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.05) 100%)",
                          border: "1px solid rgba(59, 130, 246, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#60a5fa",
                          flexShrink: 0,
                        }}
                      >
                        <Tv size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Dynamic OTT Bitrate &amp; Multi-Device Color Fidelity Previewer
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(59, 130, 246, 0.15)",
                        color: "#bfdbfe",
                        border: "1px solid rgba(59, 130, 246, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 105
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Predicts Netflix &amp; Prime Video VMAF perceptual quality scores across variable Indian cellular networks. Emulates budget smartphone display tone mapping to eliminate muddy shadow crush.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    VMAF 94.2+ Certified
                  </span>
                  <button
                    onClick={() => setIsOttStreamQcOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(59, 130, 246, 0.2)",
                      borderColor: "rgba(59, 130, 246, 0.5)",
                      color: "#bfdbfe",
                    }}
                  >
                    RUN STREAM QC ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 106 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <ShoppingBag size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Post-Theatrical Ancillary Merchandising &amp; IP Licensing Hub
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 106
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Commercial IP syndication for BGMI video game skins, action figures, apparel, and in-flight airline rights. Includes strict anti-AI talent likeness cloning covenants and automated net royalty waterfall distribution.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Zero Likeness Exploitation
                  </span>
                  <button
                    onClick={() => setIsAncillaryMerchOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    LAUNCH MERCH HUB ➔
                  </button>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* ══════════════════════════════════════════════════════════════
              MODULE 20: AI SCREENPLAY RIGHTS, DEFAMATION SHIELD & BOX OFFICE PREDICTOR (Features 107-112)
              6 Dedicated Standalone Feature Cards
          ══════════════════════════════════════════════════════════════ */}
          {(activePortalTab === "director_suite" || activePortalTab === "all") &&
           isModuleVisible(20, "screenplay copyright swa wga plagiarism deepfake voice clone defamation section 79 regional dub lip sync viseme drone aerial dgca pyro music cue sheet iprs ppl box office footfall multiplex single screen") && (
          <section
            style={{
              marginBottom: "36px",
              padding: "28px",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 18, 0.7)",
              border: "1px solid rgba(212, 175, 97, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Module 20 Header */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: 700,
                      color: "#d4af61",
                      backgroundColor: "rgba(212, 175, 97, 0.12)",
                      border: "1px solid rgba(212, 175, 97, 0.35)",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    MODULE 20
                  </span>
                  <span style={{ fontSize: "12px", color: "#606070", fontFamily: "monospace" }}>
                    FEATURES #107 – #112
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#4ade80",
                      backgroundColor: "rgba(74, 222, 128, 0.12)",
                      border: "1px solid rgba(74, 222, 128, 0.3)",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      fontFamily: "monospace",
                      fontWeight: 600,
                    }}
                  >
                    ● 6 SUITE TOOLS ACTIVE
                  </span>
                </div>
              </div>
              <h2
                className="font-cinema"
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "-0.01em",
                  margin: "0 0 6px 0",
                }}
              >
                Screenplay Rights Registry, Voice Defamation Shield &amp; Theatrical Predictor
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "#9ca3af",
                  margin: 0,
                  maxWidth: "880px",
                  lineHeight: "1.5",
                }}
              >
                WGA/SWA cryptographic screenplay timestamping, Section 79 IT Act AI deepfake &amp; voice clone takedowns, regional multilingual viseme lip-sync dubbing, DGCA on-set drone pyro radars, IPRS certified cue sheets, and nationwide box office footfall predictors.
              </p>
            </div>

            {/* 6 Cards for Module 20 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {/* CARD 1: FEATURE 107 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileCheck2 size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          WGA &amp; SWA Screenplay Cryptographic Timestamp Vault
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 107
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Cryptographic SHA-256 scene-by-scene hashing and SWA/WGA guild filing verification. Proves narrative originality and prior art clearance before studio pitch meetings.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    SHA-256 Sealed
                  </span>
                  <button
                    onClick={() => setIsScreenplayCopyrightOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SEAL SCREENPLAY ➔
                  </button>
                </div>
              </div>

              {/* CARD 2: FEATURE 108 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(239, 68, 68, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0.05) 100%)",
                          border: "1px solid rgba(239, 68, 68, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f87171",
                          flexShrink: 0,
                        }}
                      >
                        <Fingerprint size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          AI Deepfake &amp; Voice Clone Defamation Interceptor
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(239, 68, 68, 0.15)",
                        color: "#fca5a5",
                        border: "1px solid rgba(239, 68, 68, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 108
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Automated web crawler detecting non-consensual voice clones and deepfakes across social media. Issues Section 79 IT Act 2000 and DMCA 24-hour mandatory removal orders.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Sec 79 IT Act
                  </span>
                  <button
                    onClick={() => setIsDeepfakeShieldOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(239, 68, 68, 0.2)",
                      borderColor: "rgba(239, 68, 68, 0.5)",
                      color: "#fca5a5",
                    }}
                  >
                    INTERCEPT CLONES ➔
                  </button>
                </div>
              </div>

              {/* CARD 3: FEATURE 109 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Languages size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Multilingual Regional Lip-Sync Dubbing Synthesizer
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 109
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Phoneme-to-viseme neural lip-sync re-targeting for Tamil, Telugu, Malayalam, and Kannada releases. Preserves the original actor’s resonant vocal pitch and natural micro-breaths.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    97.2% Viseme Sync
                  </span>
                  <button
                    onClick={() => setIsRegionalDubOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    SYNTHESIZE DUB ➔
                  </button>
                </div>
              </div>

              {/* CARD 4: FEATURE 110 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(249, 115, 22, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(249, 115, 22, 0.2) 0%, rgba(249, 115, 22, 0.05) 100%)",
                          border: "1px solid rgba(249, 115, 22, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#f97316",
                          flexShrink: 0,
                        }}
                      >
                        <Plane size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          On-Set Drone &amp; Aerial Pyro Clearance Radar
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(249, 115, 22, 0.15)",
                        color: "#fed7aa",
                        border: "1px solid rgba(249, 115, 22, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 110
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    DGCA DigitalSky Green-Zone flight clearance and pilot UIN compliance. Simulates aerial pyrotechnic blast heights to guarantee safe vertical holding envelopes for cinema drones.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Digital Sky Cleared
                  </span>
                  <button
                    onClick={() => setIsDroneClearanceOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(249, 115, 22, 0.2)",
                      borderColor: "rgba(249, 115, 22, 0.5)",
                      color: "#fed7aa",
                    }}
                  >
                    CHECK FLIGHT RADAR ➔
                  </button>
                </div>
              </div>

              {/* CARD 5: FEATURE 111 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <FileSpreadsheet size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Automated Music Cue Sheet &amp; IPRS Royalty Distribution
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 111
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Acoustic audio fingerprinting catalogs every score cue and song timecode. Automatically generates IPRS India, PPL, and ASCAP compliant XML/JSON royalty delivery manifests.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    IPRS Certified
                  </span>
                  <button
                    onClick={() => setIsMusicCueIprsOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    COMPILE CUE SHEET ➔
                  </button>
                </div>
              </div>

              {/* CARD 6: FEATURE 112 */}
              <div
                style={{
                  borderRadius: "18px",
                  backgroundColor: "rgba(18, 18, 28, 0.85)",
                  border: "1px solid rgba(212, 175, 97, 0.28)",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: "12px",
                      marginBottom: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          borderRadius: "14px",
                          background: "linear-gradient(135deg, rgba(212, 175, 97, 0.2) 0%, rgba(212, 175, 97, 0.05) 100%)",
                          border: "1px solid rgba(212, 175, 97, 0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#d4af61",
                          flexShrink: 0,
                        }}
                      >
                        <Ticket size={22} />
                      </div>
                      <div>
                        <h3
                          className="font-cinema"
                          style={{
                            fontSize: "17px",
                            fontWeight: 700,
                            color: "#ffffff",
                            margin: "2px 0 0 0",
                          }}
                        >
                          Box Office Sentiment &amp; Audience Footfall Heatmap
                        </h3>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "9px",
                        fontFamily: "monospace",
                        padding: "4px 8px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(212, 175, 97, 0.15)",
                        color: "#f7e7c4",
                        border: "1px solid rgba(212, 175, 97, 0.3)",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                      }}
                    >
                      FEATURE 112
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#9ca3af",
                      lineHeight: "1.6",
                      marginBottom: "20px",
                    }}
                  >
                    Neural network forecasting opening day &amp; 4-day weekend collections across India multiplexes and single screens. Models advance booking velocity and distributor MG recoupment.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "16px",
                  }}
                >
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>
                    Machine Learning Model
                  </span>
                  <button
                    onClick={() => setIsBoxOfficePredictorOpen(true)}
                    className="btn-cinema-gold"
                    style={{
                      height: "36px",
                      padding: "0 18px",
                      fontSize: "11px",
                      borderRadius: "999px",
                    }}
                  >
                    PREDICT COLLECTIONS ➔
                  </button>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* ══════════════════════════════════════════════════════════════
              MODULE 21: AI AUDITION VIDEO LAB, LIVE CALLBACK DISPATCHER & CBFC COMPLIANCE (Features 113-115)
          ══════════════════════════════════════════════════════════════ */}
          {(activePortalTab === "director_suite" || activePortalTab === "all") &&
           isModuleVisible(21, "self tape video audit framing eye line lufs audio callback email resend nodemailer cbfc censor board compliance gemini") && (
          <section
            style={{
              marginBottom: "36px",
              padding: "28px",
              borderRadius: "24px",
              backgroundColor: "rgba(10, 10, 18, 0.7)",
              border: "1px solid rgba(52, 211, 153, 0.22)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 800, padding: "4px 10px", borderRadius: "999px", backgroundColor: "rgba(52, 211, 153, 0.16)", color: "#6ee7b7", border: "1px solid rgba(52, 211, 153, 0.4)" }}>
                    MODULE 21
                  </span>
                  <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#d4af61", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
                    SELF-TAPE AI LAB • LIVE EMAIL CALLBACKS • CBFC CENSOR SUITE
                  </span>
                </div>
                <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af" }}>
                  FEATURES #113 – #115 • LIVE API INTEGRATED
                </span>
              </div>
              <h2 className="font-cinema" style={{ fontSize: "22px", fontWeight: 800, color: "#ffffff", margin: "0 0 6px 0" }}>
                Audition Video Auditor, Live Callback Dispatcher &amp; CBFC Compliance
              </h2>
              <p style={{ fontSize: "13px", color: "#8e8e9e", margin: 0, maxWidth: "820px", lineHeight: 1.5 }}>
                Audit performer self-tapes for framing and LUFS loudness, dispatch real HTML callback invitations via Resend/Nodemailer, and run Gemini AI CBFC pre-certification scans.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "20px" }}>
              {/* FEATURE 113 */}
              <div style={{ borderRadius: "18px", backgroundColor: "rgba(18, 18, 28, 0.85)", border: "1px solid rgba(212, 175, 97, 0.28)", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: "rgba(212, 175, 97, 0.16)", border: "1px solid rgba(212, 175, 97, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#d4af61", flexShrink: 0 }}>
                        <Video size={20} />
                      </div>
                      <h3 className="font-cinema" style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                        AI Self-Tape Framing, Eye-Line &amp; Audio Auditor
                      </h3>
                    </div>
                    <span style={{ fontSize: "9px", fontFamily: "monospace", padding: "4px 8px", borderRadius: "999px", backgroundColor: "rgba(212, 175, 97, 0.15)", color: "#fde68a", border: "1px solid rgba(212, 175, 97, 0.3)", fontWeight: 700, whiteSpace: "nowrap" }}>
                      FEATURE 113
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6, marginBottom: "18px" }}>
                    Evaluates 4K/1080p headroom, camera lens eye-line offset, and ITU-R BS.1770 LUFS dialogue loudness before submission to directors.
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>ITU-R BS.1770 Spec</span>
                  <button onClick={() => setIsSelfTapeAuditOpen(true)} className="btn-cinema-gold" style={{ height: "36px", padding: "0 16px", fontSize: "11px", borderRadius: "999px" }}>
                    AUDIT SELF-TAPE ➔
                  </button>
                </div>
              </div>

              {/* FEATURE 114 */}
              <div style={{ borderRadius: "18px", backgroundColor: "rgba(18, 18, 28, 0.85)", border: "1px solid rgba(52, 211, 153, 0.28)", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: "rgba(52, 211, 153, 0.16)", border: "1px solid rgba(52, 211, 153, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#34d399", flexShrink: 0 }}>
                        <Mail size={20} />
                      </div>
                      <h3 className="font-cinema" style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                        Live Audition Callback &amp; Shortlist Dispatcher
                      </h3>
                    </div>
                    <span style={{ fontSize: "9px", fontFamily: "monospace", padding: "4px 8px", borderRadius: "999px", backgroundColor: "rgba(52, 211, 153, 0.15)", color: "#6ee7b7", border: "1px solid rgba(52, 211, 153, 0.3)", fontWeight: 700, whiteSpace: "nowrap" }}>
                      FEATURE 114
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6, marginBottom: "18px" }}>
                    Dispatches real formatted callback invitations and studio venue slots directly to shortlisted actors via Resend &amp; Nodemailer Gmail SMTP.
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>Live Email API</span>
                  <button onClick={() => setIsCallbackDispatcherOpen(true)} className="btn-cinema-gold" style={{ height: "36px", padding: "0 16px", fontSize: "11px", borderRadius: "999px", backgroundColor: "rgba(52, 211, 153, 0.18)", borderColor: "rgba(52, 211, 153, 0.5)", color: "#6ee7b7" }}>
                    SEND CALLBACK ➔
                  </button>
                </div>
              </div>

              {/* FEATURE 115 */}
              <div style={{ borderRadius: "18px", backgroundColor: "rgba(18, 18, 28, 0.85)", border: "1px solid rgba(96, 165, 250, 0.28)", padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: "rgba(96, 165, 250, 0.16)", border: "1px solid rgba(96, 165, 250, 0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#60a5fa", flexShrink: 0 }}>
                        <ShieldCheck size={20} />
                      </div>
                      <h3 className="font-cinema" style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                        CBFC Censor Board Pre-Certification Analyzer
                      </h3>
                    </div>
                    <span style={{ fontSize: "9px", fontFamily: "monospace", padding: "4px 8px", borderRadius: "999px", backgroundColor: "rgba(96, 165, 250, 0.15)", color: "#93c5fd", border: "1px solid rgba(96, 165, 250, 0.3)", fontWeight: 700, whiteSpace: "nowrap" }}>
                      FEATURE 115
                    </span>
                  </div>
                  <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6, marginBottom: "18px" }}>
                    Runs live Gemini 2.5 Flash AI scans against CBFC 2024 U / UA 7+ / UA 13+ / UA 16+ / A rating rules, anti-tobacco scrolls, and AWBI NOCs.
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                  <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>Gemini AI + CBFC 2024</span>
                  <button onClick={() => setIsCbfcComplianceOpen(true)} className="btn-cinema-gold" style={{ height: "36px", padding: "0 16px", fontSize: "11px", borderRadius: "999px", backgroundColor: "rgba(96, 165, 250, 0.18)", borderColor: "rgba(96, 165, 250, 0.5)", color: "#93c5fd" }}>
                    SCAN CBFC RULES ➔
                  </button>
                </div>
              </div>
            </div>
          </section>
          )}

          {/* ══════════════════════════════════════════════════════════════
              MODULES 22–25: OPTICS, ART & PROPS, OTT SYNDICATION & GREEN ESG (Features 116–135)
          ══════════════════════════════════════════════════════════════ */}
          {(activePortalTab === "director_suite" || activePortalTab === "all") &&
            [22, 23, 24, 25].map((modNum) => {
              const modFeatures = ENTERPRISE_FEATURES_116_TO_135.filter((f) => f.module === modNum);
              const modTitle = modFeatures[0]?.moduleTitle || "";
              const modKeywords = modFeatures.map((f) => f.keywords).join(" ");
              if (!isModuleVisible(modNum, modKeywords)) return null;
              return (
                <section
                  key={`module-${modNum}`}
                  style={{
                    marginBottom: "36px",
                    padding: "28px",
                    borderRadius: "24px",
                    backgroundColor: "rgba(10, 10, 18, 0.7)",
                    border: "1px solid rgba(212, 175, 97, 0.22)",
                    boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div style={{ marginBottom: "24px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "10px", fontFamily: "monospace", fontWeight: 800, padding: "4px 10px", borderRadius: "999px", backgroundColor: "rgba(212, 175, 97, 0.16)", color: "#fde68a", border: "1px solid rgba(212, 175, 97, 0.4)" }}>
                          MODULE {modNum}
                        </span>
                        <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#d4af61", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}>
                          {modTitle.toUpperCase()}
                        </span>
                      </div>
                      <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af" }}>
                        FEATURES #{modFeatures[0]?.id} – #{modFeatures[modFeatures.length - 1]?.id} • GEMINI AI ENABLED
                      </span>
                    </div>
                    <h2 className="font-cinema" style={{ fontSize: "22px", fontWeight: 800, color: "#ffffff", margin: 0 }}>
                      {modTitle}
                    </h2>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "20px" }}>
                    {modFeatures.map((feat) => (
                      <div
                        key={feat.id}
                        style={{
                          borderRadius: "18px",
                          backgroundColor: "rgba(18, 18, 28, 0.85)",
                          border: `1px solid ${feat.accentColor}44`,
                          padding: "24px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                        }}
                      >
                        <div>
                          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "14px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                              <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: `${feat.accentColor}22`, border: `1px solid ${feat.accentColor}66`, display: "flex", alignItems: "center", justifyContent: "center", color: feat.accentColor, flexShrink: 0 }}>
                                <Sparkles size={19} />
                              </div>
                              <h3 className="font-cinema" style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                                {feat.title}
                              </h3>
                            </div>
                            <span style={{ fontSize: "9px", fontFamily: "monospace", padding: "4px 8px", borderRadius: "999px", backgroundColor: `${feat.accentColor}20`, color: feat.accentColor, border: `1px solid ${feat.accentColor}44`, fontWeight: 700, whiteSpace: "nowrap" }}>
                              {feat.badge}
                            </span>
                          </div>
                          <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.6, marginBottom: "18px" }}>
                            {feat.description}
                          </p>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                          <span style={{ fontSize: "11px", color: "#606070", fontFamily: "monospace" }}>{feat.specTag}</span>
                          <button
                            onClick={() => setActiveEnterpriseFeature(feat)}
                            className="btn-cinema-gold"
                            style={{
                              height: "36px",
                              padding: "0 16px",
                              fontSize: "11px",
                              borderRadius: "999px",
                              backgroundColor: `${feat.accentColor}22`,
                              borderColor: `${feat.accentColor}77`,
                              color: "#ffffff",
                            }}
                          >
                            {feat.ctaLabel}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

          {/* ══════════════════════════════════════════════════════════════
              ACTOR CASTING CALLS PORTAL SECTION
          ══════════════════════════════════════════════════════════════ */}
          <div style={{ display: activePortalTab === "castings" || activePortalTab === "all" ? "block" : "none" }}>
            {/* Search Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "0 16px",
                height: "52px",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "#08080e",
                marginBottom: "28px",
                transition: "border-color 0.2s",
              }}
            >
              <Search size={16} color="#606070" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search roles, production studios, dialects, genres..."
                style={{
                  flex: 1,
                  background: "none",
                  border: "none",
                  outline: "none",
                  color: "#ffffff",
                  fontSize: "14px",
                }}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: "#606070",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textTransform: "uppercase",
                  }}
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Filter Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              {/* Type chips */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {TYPES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setType(t.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "8px 16px",
                      borderRadius: "100px",
                      border:
                        type === t.id
                          ? "1px solid #d4af61"
                          : "1px solid rgba(255,255,255,0.1)",
                      backgroundColor:
                        type === t.id
                          ? "rgba(212,175,97,0.12)"
                          : "transparent",
                      color: type === t.id ? "#d4af61" : "#8a8a9a",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: type === t.id ? 700 : 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <t.icon size={12} />
                    {t.label}
                  </button>
                ))}
              </div>


              {/* Actor Demographic Quick Match Chips */}
              <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap", marginTop: "12px", width: "100%", paddingBottom: "8px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <span style={{ fontSize: "10px", color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", marginRight: "4px" }}>
                  Role Match:
                </span>
                {ROLE_GENDERS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGender(g.id)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      fontSize: "10px",
                      fontFamily: "monospace",
                      border: selectedGender === g.id ? "1px solid #d4af61" : "1px solid rgba(255,255,255,0.08)",
                      backgroundColor: selectedGender === g.id ? "rgba(212,175,97,0.15)" : "transparent",
                      color: selectedGender === g.id ? "#ffffff" : "#9ca3af",
                      cursor: "pointer",
                    }}
                  >
                    {g.label}
                  </button>
                ))}

                <span style={{ fontSize: "10px", color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", margin: "0 4px 0 12px" }}>
                  Age:
                </span>
                {AGE_BRACKETS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => setSelectedAge(a.id)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "6px",
                      fontSize: "10px",
                      fontFamily: "monospace",
                      border: selectedAge === a.id ? "1px solid #d4af61" : "1px solid rgba(255,255,255,0.08)",
                      backgroundColor: selectedAge === a.id ? "rgba(212,175,97,0.15)" : "transparent",
                      color: selectedAge === a.id ? "#ffffff" : "#9ca3af",
                      cursor: "pointer",
                    }}
                  >
                    {a.label}
                  </button>
                ))}
              </div>

              {/* Right controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  style={{
                    background: "#08080e",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    color: "#c0c0d0",
                    fontSize: "11px",
                    fontFamily: "monospace",
                    outline: "none",
                    cursor: "pointer",
                  }}
                >
                  {["All Languages", "Hindi", "Telugu", "Tamil", "Marathi", "Bengali", "English"].map((l) => (
                    <option key={l} value={l} style={{ background: "#0a0a10" }}>
                      {l}
                    </option>
                  ))}
                </select>

                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "11px",
                    fontFamily: "monospace",
                    color: onlyEscrow ? "#34d399" : "#8a8a9a",
                    cursor: "pointer",
                    userSelect: "none",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={onlyEscrow}
                    onChange={(e) => setOnlyEscrow(e.target.checked)}
                    style={{ accentColor: "#34d399", cursor: "pointer" }}
                  />
                  <Shield size={12} />
                  Escrow Only
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "40px 32px", display: activePortalTab === "castings" || activePortalTab === "all" ? "block" : "none",
          }}
        >
          {/* Result count row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "32px",
              paddingBottom: "16px",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              fontSize: "11px",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#606070",
            }}
          >
            <span>
              Showing{" "}
              <span style={{ color: "#d4af61", fontWeight: 700 }}>
                {filtered.length}
              </span>{" "}
              verified production sides
            </span>
            <span>Direct self-tape submissions enabled</span>
          </div>

          {filtered.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "80px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "16px",
                  backgroundColor: "rgba(212,175,97,0.1)",
                  border: "1px solid rgba(212,175,97,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#d4af61",
                }}
              >
                <Search size={24} />
              </div>
              <p className="font-cinema" style={{ fontSize: "22px", color: "#c0c0d0" }}>
                No castings match your filters
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setType("all");
                  setOnlyEscrow(false);
                  setLanguage("All Languages");
                }}
                className="btn-cinema-gold"
                style={{ height: "40px", padding: "0 24px", fontSize: "11px" }}
              >
                RESET ALL FILTERS
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                gap: "24px",
              }}
            >
              {filtered.map((call) => (
                <CastingCard key={call.id} call={call} onApply={() => { setSelectedCastingForApply(call); setIsApplyModalOpen(true); }} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Feature #28: Shortlist PDF Pitchbook Modal */}
      <PitchbookModal
        isOpen={isPitchbookOpen}
        onClose={() => setIsPitchbookOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #29: Audition Callback Dispatcher Modal */}
      <CallbackDispatcherModal
        isOpen={isCallbackOpen}
        onClose={() => setIsCallbackOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #30: Studio Archival Talent Database Modal */}
      <ArchivalTalentModal
        isOpen={isArchiveOpen}
        onClose={() => setIsArchiveOpen(false)}
      />

      {/* Feature #31: Multi-Role Role Breakdown Modal */}
      <RoleBreakdownModal
        isOpen={isRoleBreakdownOpen}
        onClose={() => setIsRoleBreakdownOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #32: Confidential Project Codenames Modal */}
      <ProjectCodenameModal
        isOpen={isCodenameOpen}
        onClose={() => setIsCodenameOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #33: Script Sides Encryption Modal */}
      <ScriptSidesEncryptionModal
        isOpen={isScriptEncryptionOpen}
        onClose={() => setIsScriptEncryptionOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #34: Shooting Schedule Logistics Modal */}
      <ShootingScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #35: Remuneration & Escrow Scale Modal */}
      <RemunerationEscrowModal
        isOpen={isEscrowCalcOpen}
        onClose={() => setIsEscrowCalcOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #36: 5-Stage Kanban Applicant Pipeline Modal */}
      <KanbanPipelineModal
        isOpen={isKanbanOpen}
        onClose={() => setIsKanbanOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #37: Casting Director Rating & Notes Modal */}
      <DirectorRatingModal
        isOpen={isDirectorRatingOpen}
        onClose={() => setIsDirectorRatingOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #38: Batch Shortlist & Constructive Feedback Modal */}
      <BatchFeedbackModal
        isOpen={isBatchFeedbackOpen}
        onClose={() => setIsBatchFeedbackOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #39: AI Ensemble Synergy & Chemistry Matcher Modal */}
      <EnsembleChemistryModal
        isOpen={isEnsembleOpen}
        onClose={() => setIsEnsembleOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #40: Casting Diversity & Regional Ratio Analytics Modal */}
      <DiversityAnalyticsModal
        isOpen={isDiversityOpen}
        onClose={() => setIsDiversityOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #41: Virtual Live Callback WebRTC Audition Room Modal */}
      <VirtualCallbackRoomModal
        isOpen={isCallbackRoomOpen}
        onClose={() => setIsCallbackRoomOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #42: Automated Waiting Lobby & Live Queue Timer Modal */}
      <WaitingLobbyModal
        isOpen={isWaitingLobbyOpen}
        onClose={() => setIsWaitingLobbyOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #43: In-Audition Live Teleprompter Modal */}
      <LiveTeleprompterModal
        isOpen={isTeleprompterOpen}
        onClose={() => setIsTeleprompterOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #44: Commercial Venue Geofencing Shield Modal */}
      <VenueGeofencingModal
        isOpen={isVenueGeofenceOpen}
        onClose={() => setIsVenueGeofenceOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #45: CINTAA 24/7 Emergency SOS & Escrow Freeze Modal */}
      <EmergencySOSModal
        isOpen={isEmergencySosOpen}
        onClose={() => setIsEmergencySosOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #46: Talent Profile Readiness Gauge Modal */}
      <ProfileReadinessModal
        isOpen={isReadinessOpen}
        onClose={() => setIsReadinessOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #47: AI Role Recommendation Feed Modal */}
      <RoleRecommendationModal
        isOpen={isRecommendationOpen}
        onClose={() => setIsRecommendationOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #48: Actor Live Availability Calendar Modal */}
      <AvailabilityCalendarModal
        isOpen={isAvailabilityOpen}
        onClose={() => setIsAvailabilityOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #49: Omnichannel WhatsApp Audition Bot Modal */}
      <WhatsAppAuditionBotModal
        isOpen={isWhatsAppBotOpen}
        onClose={() => setIsWhatsAppBotOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #50: Rangmanch Spotlight Arena Modal */}
      <SpotlightArenaModal
        isOpen={isSpotlightOpen}
        onClose={() => setIsSpotlightOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #51: Voiceover & Dubbing Studio Modal */}
      <VoiceoverDubbingModal
        isOpen={isVoiceoverOpen}
        onClose={() => setIsVoiceoverOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #52: Standard Digital Actor Contract & CINTAA Stamp Modal */}
      <ContractGeneratorModal
        isOpen={isContractGeneratorOpen}
        onClose={() => setIsContractGeneratorOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #53: Daily Call-Sheet & Call-Time Telemetry Modal */}
      <CallSheetModal
        isOpen={isCallSheetOpen}
        onClose={() => setIsCallSheetOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #54: Per Diem & Conveyance Expense Reimbursement Modal */}
      <ExpenseReimbursementModal
        isOpen={isExpenseOpen}
        onClose={() => setIsExpenseOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #55: Minor Performer Legal Guardian & Education Compliance Modal */}
      <MinorWorkPermitModal
        isOpen={isMinorPermitOpen}
        onClose={() => setIsMinorPermitOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #56: Secondary Royalties & OTT Residuals Calculator Modal */}
      <ResidualsCalculatorModal
        isOpen={isResidualsOpen}
        onClose={() => setIsResidualsOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #57: AI Virtual Look-Test & Period Costume Simulator Modal */}
      <VirtualLookTestModal
        isOpen={isVirtualLookTestOpen}
        onClose={() => setIsVirtualLookTestOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #58: Intimacy Coordinator & Sensitive Scene Protocols Modal */}
      <IntimacyProtocolModal
        isOpen={isIntimacyProtocolOpen}
        onClose={() => setIsIntimacyProtocolOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #59: AI Dialogue Dialect & Accent Coaching Studio Modal */}
      <DialectCoachModal
        isOpen={isDialectCoachOpen}
        onClose={() => setIsDialectCoachOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #60: Stunt & Action Scene Hazard Risk Assessment Modal */}
      <StuntSafetyModal
        isOpen={isStuntSafetyOpen}
        onClose={() => setIsStuntSafetyOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #61: Box Office & OTT Star-Power Intelligence Modal */}
      <StarPowerAnalyticsModal
        isOpen={isStarPowerOpen}
        onClose={() => setIsStarPowerOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #62: Dynamic Script Versioning & Revision Ledger Modal */}
      <ScriptVersioningModal
        isOpen={isScriptVersioningOpen}
        onClose={() => setIsScriptVersioningOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #63: AI Dialogue Table-Read & Multi-Voice Synthesizer Modal */}
      <DialogueTableReadModal
        isOpen={isTableReadOpen}
        onClose={() => setIsTableReadOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #64: Character Relationship Web & Emotional Arc Visualizer Modal */}
      <CharacterArcModal
        isOpen={isCharacterArcOpen}
        onClose={() => setIsCharacterArcOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #65: Production Script Breakdown & Stripboard Modal */}
      <ScriptBreakdownModal
        isOpen={isScriptBreakdownOpen}
        onClose={() => setIsScriptBreakdownOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #66: Music & Score Cue Sheet Synchronization Modal */}
      <MusicCueSheetModal
        isOpen={isMusicCueOpen}
        onClose={() => setIsMusicCueOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #67: VFX Marker Tracking & Green-Screen Pipeline Modal */}
      <VfxTrackingModal
        isOpen={isVfxTrackingOpen}
        onClose={() => setIsVfxTrackingOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #68: Color Grading LUT & ACEScc Pipeline Modal */}
      <ColorGradeLutModal
        isOpen={isColorGradeLutOpen}
        onClose={() => setIsColorGradeLutOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #69: Foley & ADR Dialogue Replacement Studio Modal */}
      <AdrStudioModal
        isOpen={isAdrStudioOpen}
        onClose={() => setIsAdrStudioOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #70: CBFC Censor Certification & Cut Tracker Modal */}
      <CensorComplianceModal
        isOpen={isCensorComplianceOpen}
        onClose={() => setIsCensorComplianceOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #71: Secure Executive Screening Room & DRM Modal */}
      <ScreeningRoomModal
        isOpen={isScreeningRoomOpen}
        onClose={() => setIsScreeningRoomOpen(false)}
        defaultProject={selectedPitchProject}
      />
      {/* Feature #72: LED Wall ICVFX & Unreal Stage Sync Modal */}
      <IcvfxStageModal
        isOpen={isIcvfxStageOpen}
        onClose={() => setIsIcvfxStageOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #73: DIT Live Color Grading & Video Assist Hub Modal */}
      <DitLiveGradeModal
        isOpen={isDitLiveGradeOpen}
        onClose={() => setIsDitLiveGradeOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #74: DCI Cinema Package & Theatrical KDM Encryption Modal */}
      <DcpPackagingModal
        isOpen={isDcpPackagingOpen}
        onClose={() => setIsDcpPackagingOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #75: Multi-Territory OTT Licensing & Escrow Waterfall Modal */}
      <OttLicensingModal
        isOpen={isOttLicensingOpen}
        onClose={() => setIsOttLicensingOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #76: Box Office Predictive & Occupancy Tracker Modal */}
      <BoxOfficeTrackerModal
        isOpen={isBoxOfficeTrackerOpen}
        onClose={() => setIsBoxOfficeTrackerOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #77: Theatrical Marketing & Influencer Screener Vault Modal */}
      <TheatricalCampaignModal
        isOpen={isTheatricalCampaignOpen}
        onClose={() => setIsTheatricalCampaignOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #78: International Film Festival & Awards Manager Modal */}
      <FilmFestivalManagerModal
        isOpen={isFilmFestivalManagerOpen}
        onClose={() => setIsFilmFestivalManagerOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #79: Bulk Crowd & Atmosphere Casting Modal */}
      <BulkCrowdCastingModal
        isOpen={isBulkCrowdOpen}
        onClose={() => setIsBulkCrowdOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #80: Wardrobe Continuity & Visual Matcher Modal */}
      <WardrobeContinuityModal
        isOpen={isWardrobeContinuityOpen}
        onClose={() => setIsWardrobeContinuityOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #81: Daily Wrap Payroll & Instant Settlement Modal */}
      <DailyWrapPayrollModal
        isOpen={isDailyWrapPayrollOpen}
        onClose={() => setIsDailyWrapPayrollOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #82: Minor Artist Chaperone & On-Set Child Welfare Modal */}
      <MinorWelfareModal
        isOpen={isMinorWelfareOpen}
        onClose={() => setIsMinorWelfareOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #83: Specialty Stunt & Precision Performer Roster Modal */}
      <SpecialtyStuntRosterModal
        isOpen={isSpecialtyStuntOpen}
        onClose={() => setIsSpecialtyStuntOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #84: Orchestral Score & Soundstage Session Recorder Modal */}
      <OrchestralScoreModal
        isOpen={isOrchestralScoreOpen}
        onClose={() => setIsOrchestralScoreOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #85: Dolby Atmos 7.1.4 Spatial Audio Mixer Modal */}
      <DolbyAtmosSpatialModal
        isOpen={isDolbyAtmosSpatialOpen}
        onClose={() => setIsDolbyAtmosSpatialOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #86: Film Soundtrack Licensing & IPRS Royalty Modal */}
      <SoundtrackLicensingModal
        isOpen={isSoundtrackLicensingOpen}
        onClose={() => setIsSoundtrackLicensingOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #87: AI Lyric Adaptation & Multilingual Singer Matcher Modal */}
      <VocalTimbreMatcherModal
        isOpen={isVocalTimbreMatcherOpen}
        onClose={() => setIsVocalTimbreMatcherOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #88: Foley & Ambisonic Sound Bank Modal */}
      <FoleyAmbisonicsModal
        isOpen={isFoleyAmbisonicsOpen}
        onClose={() => setIsFoleyAmbisonicsOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #89: Tax Rebate Calculator Modal */}
      <TaxRebateCalculatorModal
        isOpen={isTaxRebateCalcOpen}
        onClose={() => setIsTaxRebateCalcOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #90: ATA Carnet & Gear Customs Logistics Modal */}
      <AtaCarnetLogisticsModal
        isOpen={isAtaCarnetLogisticsOpen}
        onClose={() => setIsAtaCarnetLogisticsOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #91: Foreign Cast & Crew Visa Fast-Track Modal */}
      <ForeignCrewVisaModal
        isOpen={isForeignCrewVisaOpen}
        onClose={() => setIsForeignCrewVisaOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #92: Multi-Language Subtitle & Dub QC Modal */}
      <SubtitleDubQcModal
        isOpen={isSubtitleDubQcOpen}
        onClose={() => setIsSubtitleDubQcOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #93: Global Sales Agent & Territory Rights Vault Modal */}
      <FilmMarketSalesModal
        isOpen={isFilmMarketSalesOpen}
        onClose={() => setIsFilmMarketSalesOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #94: Film Completion Guarantor & Bond Escrow Modal */}
      <CompletionGuarantorModal
        isOpen={isCompletionGuarantorOpen}
        onClose={() => setIsCompletionGuarantorOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #95: Zero-Trust Forensic Screener & Watermark Vault Modal */}
      <ForensicScreenerModal
        isOpen={isForensicScreenerOpen}
        onClose={() => setIsForensicScreenerOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #96: 4K/8K Archival Film Restoration & Stock Preserver Modal */}
      <FilmRestorationModal
        isOpen={isFilmRestorationOpen}
        onClose={() => setIsFilmRestorationOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #97: Transmedia Franchise Canon & Multiverse Bible Engine Modal */}
      <FranchiseCanonModal
        isOpen={isFranchiseCanonOpen}
        onClose={() => setIsFranchiseCanonOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #98: Cryptographic PKI eSign & Tamper-Proof Smart Contract Vault Modal */}
      <CryptographicEsignModal
        isOpen={isCryptographicEsignOpen}
        onClose={() => setIsCryptographicEsignOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #99: DIT Camera Mag Offload & Checksum Verification Vault Modal */}
      <CameraMediaOffloadModal
        isOpen={isCameraMediaOffloadOpen}
        onClose={() => setIsCameraMediaOffloadOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #100: Global Film Territory Sales & Revenue Waterfall Ledger Modal */}
      <GlobalTerritoryWaterfallModal
        isOpen={isGlobalTerritoryWaterfallOpen}
        onClose={() => setIsGlobalTerritoryWaterfallOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #101: AI Screenplay Dialogue Punch-Up & Subtext Sentiment Studio Modal */}
      <ScriptDialoguePunchUpModal
        isOpen={isDialoguePunchUpOpen}
        onClose={() => setIsDialoguePunchUpOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #102: NeRF & 3D Gaussian Splatting Virtual Location Scout Modal */}
      <NerfGaussianLocationScoutModal
        isOpen={isNerfLocationScoutOpen}
        onClose={() => setIsNerfLocationScoutOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #103: Automated AI Intimacy & Stunt Choreography Safety Blueprint Modal */}
      <IntimacyStuntChoreographyModal
        isOpen={isIntimacyStuntSafetyOpen}
        onClose={() => setIsIntimacyStuntSafetyOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #104: AI Micro-Expression & Dramatic Tension Heatmap Analyzer Modal */}
      <MicroExpressionSentimentModal
        isOpen={isMicroExpressionOpen}
        onClose={() => setIsMicroExpressionOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #105: Dynamic OTT Bitrate & Multi-Device Color Fidelity Previewer Modal */}
      <OttColorStreamQcModal
        isOpen={isOttStreamQcOpen}
        onClose={() => setIsOttStreamQcOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #106: Post-Theatrical Ancillary Merchandising & IP Licensing Hub Modal */}
      <AncillaryMerchandisingHubModal
        isOpen={isAncillaryMerchOpen}
        onClose={() => setIsAncillaryMerchOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #107: WGA & SWA Screenplay Cryptographic Timestamp Vault Modal */}
      <ScreenplayCopyrightVaultModal
        isOpen={isScreenplayCopyrightOpen}
        onClose={() => setIsScreenplayCopyrightOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #108: AI Deepfake & Voice Clone Defamation Interceptor Modal */}
      <DeepfakeVoiceCloneShieldModal
        isOpen={isDeepfakeShieldOpen}
        onClose={() => setIsDeepfakeShieldOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #109: Multilingual Regional Lip-Sync Dubbing Synthesizer Studio Modal */}
      <RegionalLipSyncDubStudioModal
        isOpen={isRegionalDubOpen}
        onClose={() => setIsRegionalDubOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #110: On-Set Drone & Aerial Pyro Clearance Radar with DGCA Compliance Modal */}
      <DroneAerialPyroClearanceModal
        isOpen={isDroneClearanceOpen}
        onClose={() => setIsDroneClearanceOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #111: Automated Music Cue Sheet & IPRS Royalty Distribution Engine Modal */}
      <MusicCueSheetIprsModal
        isOpen={isMusicCueIprsOpen}
        onClose={() => setIsMusicCueIprsOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #112: Box Office Sentiment & Audience Footfall Heatmap Predictor Modal */}
      <BoxOfficeFootfallPredictorModal
        isOpen={isBoxOfficePredictorOpen}
        onClose={() => setIsBoxOfficePredictorOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #113: AI Self-Tape Framing, Eye-Line & Audio Quality Auditor Modal */}
      <SelfTapeVideoAuditModal
        isOpen={isSelfTapeAuditOpen}
        onClose={() => setIsSelfTapeAuditOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #114: Live Audition Callback & Shortlist Email Dispatcher Modal */}
      <LiveCallbackDispatcherModal
        isOpen={isCallbackDispatcherOpen}
        onClose={() => setIsCallbackDispatcherOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Feature #115: CBFC Censor Board Pre-Certification & Cut Analyzer Modal */}
      <CbfcCensorComplianceModal
        isOpen={isCbfcComplianceOpen}
        onClose={() => setIsCbfcComplianceOpen(false)}
        defaultProject={selectedPitchProject}
      />

      {/* Features #116–#135: Universal Enterprise Cinema Suite Modal */}
      <EnterpriseCinemaSuiteModal
        feature={activeEnterpriseFeature}
        onClose={() => setActiveEnterpriseFeature(null)}
        defaultProject={selectedPitchProject}
      />

      {/* Live Supabase Postgres Casting Call Publisher */}
      <PostCastingCallModal
        isOpen={isPostCastingOpen}
        onClose={() => setIsPostCastingOpen(false)}
      />

      {/* Quick Audition Application Modal for Performers */}
      <AuditionApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        castingCall={selectedCastingForApply}
      />

      {/* Universal Command+K Spotlight Tool Launcher */}
      <CommandKModal
        isOpen={isCommandKOpen}
        onClose={() => setIsCommandKOpen(false)}
        onSelectTool={handleSelectToolFromCommandK}
      />
    </>
  );
}

function CastingCard({ call, onApply }: { call: typeof CASTINGS[0]; onApply: () => void }) {
  return (
    <div
      style={{
        borderRadius: "20px",
        backgroundColor: "#07070b",
        border: "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = `${call.color}55`;
        e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.6), 0 0 0 1px ${call.color}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", backgroundColor: "#030305" }}>
        <img
          src={call.image}
          alt={call.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "brightness(0.75) contrast(1.1)",
            transition: "transform 0.5s ease, filter 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.06)";
            e.currentTarget.style.filter = "brightness(0.85) contrast(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.filter = "brightness(0.75) contrast(1.1)";
          }}
        />

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(7,7,11,0.9) 0%, transparent 55%)",
          }}
        />

        {/* Top badges */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            right: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <span
            style={{
              padding: "4px 10px",
              borderRadius: "6px",
              backgroundColor: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(8px)",
              fontSize: "9px",
              fontFamily: "monospace",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: call.color,
              border: `1px solid ${call.color}55`,
            }}
          >
            {call.typeLabel}
          </span>

          {call.escrow && (
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                padding: "4px 10px",
                borderRadius: "6px",
                backgroundColor: "rgba(52,211,153,0.15)",
                backdropFilter: "blur(8px)",
                fontSize: "9px",
                fontFamily: "monospace",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#34d399",
                border: "1px solid rgba(52,211,153,0.3)",
              }}
            >
              <Shield size={9} />
              ESCROW
            </span>
          )}
        </div>

        {/* Deadline badge — bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            left: "12px",
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "10px",
            fontFamily: "monospace",
            color: call.daysLeft <= 7 ? "#f87171" : "#e0e0f0",
            fontWeight: 600,
          }}
        >
          <Clock size={11} />
          {call.daysLeft <= 7
            ? `⚠ ${call.daysLeft} days left`
            : `${call.daysLeft} days • ${call.deadline}`}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: "20px", flex: 1, display: "flex", flexDirection: "column", gap: "14px" }}>
        {/* Studio + location */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "10px",
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#606070",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {call.verified && <BadgeCheck size={11} color="#d4af61" />}
            {call.studio}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <MapPin size={9} />
            {call.location.split(",")[0]}
          </span>
        </div>

        {/* Title */}
        <div>
          <h2
            className="font-cinema"
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 4px 0",
              lineHeight: 1.2,
            }}
          >
            {call.title}
          </h2>
          <p style={{ fontSize: "11px", color: call.color, margin: 0, fontWeight: 600 }}>
            {call.subtitle}
          </p>
        </div>

        {/* Synopsis */}
        <p
          style={{
            fontSize: "12px",
            color: "#9a9aa8",
            lineHeight: 1.65,
            margin: 0,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {call.synopsis}
        </p>

        {/* Roles */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <p
            style={{
              fontSize: "9px",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              color: "#606070",
              margin: 0,
            }}
          >
            Open Roles
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {call.roles.map((r) => (
              <span
                key={r.name}
                style={{
                  padding: "4px 10px",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  fontSize: "11px",
                  color: "#c0c0d0",
                  fontFamily: "monospace",
                }}
              >
                {r.name}
              </span>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {call.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "3px 8px",
                borderRadius: "4px",
                backgroundColor: `${call.color}12`,
                border: `1px solid ${call.color}30`,
                fontSize: "9px",
                fontFamily: "monospace",
                fontWeight: 600,
                color: call.color,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: "14px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "9px",
                fontFamily: "monospace",
                textTransform: "uppercase",
                color: "#606070",
                letterSpacing: "0.1em",
              }}
            >
              Budget / Fee
            </div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#d4af61",
                fontFamily: "monospace",
              }}
            >
              {call.budget}
            </div>
          </div>


          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "14px" }}>
            <button
              onClick={(e) => {
                e.preventDefault();
                onApply();
              }}
              className="btn-cinema-gold"
              style={{
                flex: 1,
                height: "36px",
                fontSize: "11px",
                fontWeight: 700,
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              }}
            >
              <span>APPLY FOR ROLE</span>
              <span>➔</span>
            </button>
            <Link
              href={`/casting-calls/${call.id}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "10px 20px",
                borderRadius: "10px",
                backgroundColor: call.color,
                color: "#040406",
                fontSize: "11px",
                fontFamily: "monospace",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                textDecoration: "none",
                transition: "opacity 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              VIEW SIDES <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
