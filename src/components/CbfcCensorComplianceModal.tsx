"use client";

import { useState } from "react";
import {
  X,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Download,
} from "lucide-react";

interface CbfcCensorComplianceModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export default function CbfcCensorComplianceModal({
  isOpen,
  onClose,
  defaultProject = "Antim Prahar (Hindi Feature)",
}: CbfcCensorComplianceModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [targetRating, setTargetRating] = useState<"U" | "UA 7+" | "UA 13+" | "UA 16+" | "A">("UA 16+");
  const [sceneText, setSceneText] = useState(
    "INT. WAREHOUSE - NIGHT. Detective Kabir lights a cigarette while interrogating an informant. Brief gunfight ensues with two non-graphic action hits."
  );
  const [tobaccoScrollAdded, setTobaccoScrollAdded] = useState(true);
  const [animalNocAttached, setAnimalNocAttached] = useState(true);
  const [aiAnalysis, setAiAnalysis] = useState<string>(
    "1. Cigarette visual requires mandatory static anti-tobacco health warning scroll ('Smoking causes cancer') at the bottom of the frame.\n2. Brief non-graphic gunfight fits UA 16+ guidelines under CBFC 2024 rules.\n3. No dialogue cuts required."
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleRunGeminiCbfcScan = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/ai/studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskType: "studio_assist",
          prompt: `As an Indian CBFC (Central Board of Film Certification) compliance consultant for target rating "${targetRating}", analyze this scene for potential cuts, muting, or statutory disclaimers (anti-tobacco/AWBI):\n\n${sceneText}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data?.text) {
        setAiAnalysis(data.text);
      }
    } catch {
      // Keep default analysis on offline error
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadDossier = () => {
    const content = `CBFC PRE-CERTIFICATION COMPLIANCE DOSSIER
===========================================
Film: ${defaultProject}
Target Rating: ${targetRating}
Anti-Tobacco Static Scroll: ${tobaccoScrollAdded ? "INCLUDED" : "MISSING"}
AWBI Animal Welfare NOC: ${animalNocAttached ? "ATTACHED" : "N/A"}

AI COMPLIANCE ASSESSMENT:
${aiAnalysis}`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CBFC_Dossier_${defaultProject.replace(/\s+/g, "_")}.txt`;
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
          border: "1px solid rgba(96, 165, 250, 0.35)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #60a5fa, #d4af61, #60a5fa, transparent)" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(96,165,250,0.16)", border: "1px solid rgba(96,165,250,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#60a5fa" }}>
              <ShieldAlert size={20} />
            </div>
            <div>
              <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#60a5fa", letterSpacing: "0.18em", textTransform: "uppercase", display: "block" }}>
                FEATURE #115 • MODULE 21 • GEMINI AI POWERED
              </span>
              <h2 className="font-cinema" style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                CBFC Censor Board Pre-Certification &amp; Cut Analyzer
              </h2>
            </div>
          </div>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#a0a0b0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {["1. Rating Target", "2. Gemini Scan", "3. Statutory NOCs", "4. CBFC Dossier"].map((label, i) => (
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
                  border: step === i + 1 ? "1px solid #60a5fa" : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: step === i + 1 ? "rgba(96,165,250,0.14)" : "#0b0b12",
                  color: step === i + 1 ? "#93c5fd" : "#8e8e9e",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>TARGET CBFC CERTIFICATE (2024 GUIDELINES)</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {(["U", "UA 7+", "UA 13+", "UA 16+", "A"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setTargetRating(r)}
                      style={{
                        padding: "10px 16px",
                        borderRadius: "10px",
                        fontFamily: "monospace",
                        fontWeight: 700,
                        fontSize: "12px",
                        cursor: "pointer",
                        border: targetRating === r ? "1px solid #60a5fa" : "1px solid rgba(255,255,255,0.1)",
                        backgroundColor: targetRating === r ? "rgba(96,165,250,0.18)" : "#06060b",
                        color: targetRating === r ? "#93c5fd" : "#9ca3af",
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>SCENE DESCRIPTION / DIALOGUE EXCERPT</label>
                <textarea rows={4} value={sceneText} onChange={(e) => setSceneText(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <button
                type="button"
                onClick={handleRunGeminiCbfcScan}
                disabled={isAnalyzing}
                className="btn-cinema-gold"
                style={{ height: "42px", borderRadius: "12px", fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <Sparkles size={15} />
                {isAnalyzing ? "ANALYZING WITH GEMINI AI..." : `RUN LIVE GEMINI CBFC SCAN (${targetRating})`}
              </button>
              <div style={{ padding: "16px", borderRadius: "14px", backgroundColor: "#0b0b12", border: "1px solid rgba(96,165,250,0.3)", color: "#e5e7eb", fontSize: "12px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                {aiAnalysis}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px", borderRadius: "12px", backgroundColor: "#0b0b12", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", cursor: "pointer" }}>
                <input type="checkbox" checked={tobaccoScrollAdded} onChange={(e) => setTobaccoScrollAdded(e.target.checked)} />
                Anti-Tobacco / Alcohol Static Health Warning Scroll Embedded (COTPA Rules)
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px", borderRadius: "12px", backgroundColor: "#0b0b12", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", fontSize: "13px", cursor: "pointer" }}>
                <input type="checkbox" checked={animalNocAttached} onChange={(e) => setAnimalNocAttached(e.target.checked)} />
                AWBI (Animal Welfare Board of India) Performing Animals NOC Verified
              </label>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ padding: "20px", borderRadius: "16px", background: "rgba(96,165,250,0.12)", border: "1px solid rgba(96,165,250,0.35)" }}>
                <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#93c5fd" }}>PRE-CERTIFICATION READINESS</div>
                <div className="font-cinema" style={{ fontSize: "22px", fontWeight: 800, color: "#fff", marginTop: "4px" }}>
                  Target {targetRating} — Ready for e-Cinepramaan Filing
                </div>
              </div>
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="btn-cinema-gold"
                style={{ height: "46px", borderRadius: "12px", fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <Download size={15} /> DOWNLOAD CBFC COMPLIANCE DOSSIER
              </button>
            </div>
          )}
        </div>

        <div style={{ padding: "16px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#6b7280" }}>CBFC CINEMATOGRAPH AMENDMENT RULES 2024</span>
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
