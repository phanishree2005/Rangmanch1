"use client";

import { useState } from "react";
import {
  X,
  Video,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sliders,
  Volume2,
  Eye,
  Sparkles,
  Download,
} from "lucide-react";

interface SelfTapeVideoAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export default function SelfTapeVideoAuditModal({
  isOpen,
  onClose,
  defaultProject = "Antim Prahar — Lead Audition Self-Tape",
}: SelfTapeVideoAuditModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [performerName, setPerformerName] = useState("Ananya Sharma");
  const [cameraResolution, setCameraResolution] = useState<"4K_LOG" | "1080P_REC709" | "720P_MOBILE">("1080P_REC709");
  const [backdropType, setBackdropType] = useState<"neutral_grey" | "cinema_black" | "natural_room">("neutral_grey");
  const [eyeLineAngleDeg, setEyeLineAngleDeg] = useState(12);
  const [audioLufs, setAudioLufs] = useState(-14.2);
  const [noiseFloorDb, setNoiseFloorDb] = useState(-58);
  const [auditPassed, setAuditPassed] = useState(false);

  if (!isOpen) return null;

  const framingScore = cameraResolution === "4K_LOG" ? 98 : cameraResolution === "1080P_REC709" ? 94 : 76;
  const eyeLineScore = eyeLineAngleDeg <= 15 ? 96 : eyeLineAngleDeg <= 25 ? 84 : 68;
  const audioScore = audioLufs >= -18 && audioLufs <= -12 && noiseFloorDb <= -50 ? 95 : 79;
  const overallScore = Math.round((framingScore + eyeLineScore + audioScore) / 3);

  const handleDownloadReport = () => {
    const report = `RANGMANCH SELF-TAPE TECHNICAL AUDIT REPORT
==========================================
Project: ${defaultProject}
Performer: ${performerName}
Resolution Profile: ${cameraResolution}
Backdrop: ${backdropType}
Eye-Line Lens Offset: ${eyeLineAngleDeg} deg (Score: ${eyeLineScore}/100)
Audio Loudness: ${audioLufs} LUFS | Noise Floor: ${noiseFloorDb} dB (Score: ${audioScore}/100)
Overall Studio Readiness Score: ${overallScore}/100
Status: ${overallScore >= 85 ? "APPROVED FOR DIRECTOR SCREENING" : "RESHOOT RECOMMENDED"}`;

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `SelfTape_Audit_${performerName.replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal-panel"
        style={{
          maxWidth: "740px",
          width: "100%",
          background: "linear-gradient(180deg, #101018 0%, #09090e 100%)",
          border: "1px solid rgba(212, 175, 97, 0.35)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #d4af61, #fde68a, #d4af61, transparent)" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(212,175,97,0.16)", border: "1px solid rgba(212,175,97,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#d4af61" }}>
              <Video size={20} />
            </div>
            <div>
              <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#d4af61", letterSpacing: "0.18em", textTransform: "uppercase", display: "block" }}>
                FEATURE #113 • MODULE 21
              </span>
              <h2 className="font-cinema" style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                AI Self-Tape Framing, Eye-Line &amp; Audio Auditor
              </h2>
            </div>
          </div>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#a0a0b0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Stepper */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {["1. Tape Setup", "2. Framing & Eye-Line", "3. Audio & LUFS", "4. Studio Score"].map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep((i + 1) as 1 | 2 | 3 | 4)}
                style={{
                  padding: "8px 10px",
                  borderRadius: "10px",
                  fontSize: "11px",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  cursor: "pointer",
                  border: step === i + 1 ? "1px solid #d4af61" : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: step === i + 1 ? "rgba(212,175,97,0.15)" : "#0b0b12",
                  color: step === i + 1 ? "#fde68a" : "#8e8e9e",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>PERFORMER NAME</label>
                <input
                  value={performerName}
                  onChange={(e) => setPerformerName(e.target.value)}
                  style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>CAMERA CAPTURE PROFILE</label>
                  <select
                    value={cameraResolution}
                    onChange={(e) => setCameraResolution(e.target.value as "4K_LOG" | "1080P_REC709" | "720P_MOBILE")}
                    style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }}
                  >
                    <option value="4K_LOG">4K ProRes / Cinema Log</option>
                    <option value="1080P_REC709">1080p Rec.709 (Standard)</option>
                    <option value="720P_MOBILE">720p Mobile Compressed</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>BACKDROP ENVIRONMENT</label>
                  <select
                    value={backdropType}
                    onChange={(e) => setBackdropType(e.target.value as "neutral_grey" | "cinema_black" | "natural_room")}
                    style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }}
                  >
                    <option value="neutral_grey">Neutral Studio Grey</option>
                    <option value="cinema_black">Cinema Matte Black</option>
                    <option value="natural_room">Natural Apartment Wall</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ padding: "16px", borderRadius: "14px", backgroundColor: "#0d0d16", border: "1px solid rgba(212,175,97,0.25)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#d4af61", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
                  <Eye size={16} /> Eye-Line Angle Offset vs. Camera Lens
                </div>
                <input
                  type="range"
                  min={2}
                  max={40}
                  value={eyeLineAngleDeg}
                  onChange={(e) => setEyeLineAngleDeg(Number(e.target.value))}
                  style={{ width: "100%" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontFamily: "monospace", color: "#cbd5e1", marginTop: "6px" }}>
                  <span>Offset: {eyeLineAngleDeg}°</span>
                  <span style={{ color: eyeLineScore >= 90 ? "#34d399" : "#fbbf24" }}>
                    {eyeLineScore >= 90 ? "Optimal Off-Camera Reader Placement" : "Too Wide — Move Reader Closer to Lens"}
                  </span>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div style={{ padding: "14px", borderRadius: "12px", backgroundColor: "#0b0b12", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ fontSize: "11px", color: "#9ca3af", fontFamily: "monospace" }}>HEADROOM &amp; MEDIUM CLOSE-UP</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#34d399", marginTop: "4px" }}>{framingScore}/100</div>
                </div>
                <div style={{ padding: "14px", borderRadius: "12px", backgroundColor: "#0b0b12", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div style={{ fontSize: "11px", color: "#9ca3af", fontFamily: "monospace" }}>EYE-LINE DISCIPLINE</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#d4af61", marginTop: "4px" }}>{eyeLineScore}/100</div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ padding: "16px", borderRadius: "14px", backgroundColor: "#0d0d16", border: "1px solid rgba(52,211,153,0.25)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#34d399", fontSize: "13px", fontWeight: 700, marginBottom: "10px" }}>
                  <Volume2 size={16} /> Dialogue Loudness &amp; Room Noise Floor
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div>
                    <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "4px" }}>INTEGRATED LUFS ({audioLufs} LUFS)</label>
                    <input type="range" min={-28} max={-8} step={0.5} value={audioLufs} onChange={(e) => setAudioLufs(Number(e.target.value))} style={{ width: "100%" }} />
                  </div>
                  <div>
                    <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "4px" }}>ROOM NOISE FLOOR ({noiseFloorDb} dB)</label>
                    <input type="range" min={-70} max={-30} step={1} value={noiseFloorDb} onChange={(e) => setNoiseFloorDb(Number(e.target.value))} style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
              <div style={{ padding: "14px", borderRadius: "12px", backgroundColor: "#0b0b12", border: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#cbd5e1", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Sliders size={15} color="#34d399" /> Broadcast Audio Readiness
                </span>
                <span style={{ fontSize: "16px", fontWeight: 800, fontFamily: "monospace", color: audioScore >= 90 ? "#34d399" : "#fbbf24" }}>{audioScore}/100</span>
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ padding: "20px", borderRadius: "16px", background: "linear-gradient(135deg, rgba(52,211,153,0.12) 0%, rgba(12,12,18,0.9) 100%)", border: "1px solid rgba(52,211,153,0.35)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#34d399", letterSpacing: "0.14em" }}>FINAL SELF-TAPE STUDIO READINESS</div>
                  <div className="font-cinema" style={{ fontSize: "24px", fontWeight: 800, color: "#fff", marginTop: "4px" }}>
                    {overallScore}/100 — {overallScore >= 85 ? "Director Screening Ready" : "Reshoot Suggested"}
                  </div>
                </div>
                <Sparkles size={28} color="#d4af61" />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => setAuditPassed(true)}
                  className="btn-cinema-gold"
                  style={{ height: "46px", borderRadius: "12px", fontSize: "12px" }}
                >
                  {auditPassed ? "✓ CERTIFIED FOR CASTING QUEUE" : "CERTIFY & ATTACH TO SUBMISSION"}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  style={{ height: "46px", borderRadius: "12px", fontSize: "12px", fontFamily: "monospace", fontWeight: 700, backgroundColor: "#141422", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
                >
                  <Download size={15} /> DOWNLOAD TECH REPORT
                </button>
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: "16px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#6b7280" }}>ITU-R BS.1770-4 &amp; SMPTE AUDITION SPEC</span>
          <div style={{ display: "flex", gap: "10px" }}>
            {step > 1 && (
              <button type="button" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)} style={{ height: "38px", padding: "0 16px", borderRadius: "999px", backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#d1d5db", cursor: "pointer", fontSize: "11px", fontFamily: "monospace", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={13} /> BACK
              </button>
            )}
            {step < 4 ? (
              <button type="button" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)} className="btn-cinema-gold" style={{ height: "38px", padding: "0 20px", fontSize: "11px" }}>
                NEXT STEP <ArrowRight size={13} />
              </button>
            ) : (
              <button type="button" onClick={onClose} className="btn-cinema-gold" style={{ height: "38px", padding: "0 20px", fontSize: "11px" }}>
                DONE <CheckCircle2 size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
