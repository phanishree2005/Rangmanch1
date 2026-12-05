"use client";

import { useState } from "react";
import {
  X,
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  MapPin,
} from "lucide-react";

interface LiveCallbackDispatcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export default function LiveCallbackDispatcherModal({
  isOpen,
  onClose,
  defaultProject = "Antim Prahar — Lead Casting Callback",
}: LiveCallbackDispatcherModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [recipientEmail, setRecipientEmail] = useState("phanishreenkulkarni43@gmail.com");
  const [talentName, setTalentName] = useState("Ananya Sharma");
  const [roleTitle, setRoleTitle] = useState("Meera Deshmukh (Lead Intelligence Analyst)");
  const [auditionDate, setAuditionDate] = useState("2026-12-12 at 11:30 AM IST");
  const [studioLocation, setAuditionLocation] = useState("Mehboob Studio Stage 4, Bandra West, Mumbai");
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<{ ok?: boolean; provider?: string; id?: string; error?: string } | null>(null);

  if (!isOpen) return null;

  const handleDispatchCallback = async () => {
    setIsSending(true);
    setSendResult(null);
    try {
      const res = await fetch("/api/notifications/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: recipientEmail,
          subject: `[RANGMANCH CALLBACK] ${roleTitle} — ${defaultProject}`,
          html: `<div style="font-family:sans-serif;background:#0a0a0f;color:#f5f5f7;padding:24px;border-radius:12px;border:1px solid #d4af61;">
            <h2 style="color:#d4af61;margin-top:0;">Official Audition Callback Invitation</h2>
            <p>Dear <strong>${talentName}</strong>,</p>
            <p>Congratulations! You have been shortlisted for a live callback audition for <strong>${roleTitle}</strong> in <strong>${defaultProject}</strong>.</p>
            <ul>
              <li><strong>Date &amp; Time:</strong> ${auditionDate}</li>
              <li><strong>Venue:</strong> ${studioLocation}</li>
              <li><strong>Escrow Protection:</strong> CINTAA Section 194J Verified</li>
            </ul>
            <p style="color:#9ca3af;font-size:12px;">Dispatched via Rangmanch Studio Director Suite.</p>
          </div>`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setSendResult({ ok: true, provider: data.provider, id: data.id });
        setStep(4);
      } else {
        setSendResult({ ok: false, error: data.error || "Email dispatch failed." });
      }
    } catch {
      setSendResult({ ok: false, error: "Network error dispatching callback email." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal-panel"
        style={{
          maxWidth: "740px",
          width: "100%",
          background: "linear-gradient(180deg, #101018 0%, #09090e 100%)",
          border: "1px solid rgba(52, 211, 153, 0.35)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #34d399, #d4af61, #34d399, transparent)" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 28px", borderBottom: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#34d399" }}>
              <Mail size={20} />
            </div>
            <div>
              <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#34d399", letterSpacing: "0.18em", textTransform: "uppercase", display: "block" }}>
                FEATURE #114 • MODULE 21 • LIVE EMAIL API
              </span>
              <h2 className="font-cinema" style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                Live Audition Callback &amp; Shortlist Dispatcher
              </h2>
            </div>
          </div>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#a0a0b0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {["1. Talent", "2. Schedule", "3. Live Dispatch", "4. Receipt"].map((label, i) => (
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
                  border: step === i + 1 ? "1px solid #34d399" : "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: step === i + 1 ? "rgba(52,211,153,0.14)" : "#0b0b12",
                  color: step === i + 1 ? "#6ee7b7" : "#8e8e9e",
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>TALENT NAME</label>
                <input value={talentName} onChange={(e) => setTalentName(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>RECIPIENT EMAIL (LIVE RESEND / GMAIL SMTP)</label>
                <input type="email" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(52,211,153,0.35)", color: "#fff", fontSize: "13px" }} />
              </div>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "6px" }}>ROLE SHORTLISTED FOR</label>
                <input value={roleTitle} onChange={(e) => setRoleTitle(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                  <Calendar size={13} color="#d4af61" /> CALLBACK DATE &amp; TIME
                </label>
                <input value={auditionDate} onChange={(e) => setAuditionDate(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
              <div>
                <label style={{ fontSize: "11px", fontFamily: "monospace", color: "#9ca3af", display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                  <MapPin size={13} color="#34d399" /> STUDIO / AUDITION VENUE
                </label>
                <input value={studioLocation} onChange={(e) => setAuditionLocation(e.target.value)} style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ padding: "16px", borderRadius: "14px", backgroundColor: "#0b0b12", border: "1px solid rgba(212,175,97,0.3)", fontSize: "13px", color: "#d1d5db", lineHeight: 1.6 }}>
                <div><strong>To:</strong> {talentName} &lt;{recipientEmail}&gt;</div>
                <div><strong>Role:</strong> {roleTitle}</div>
                <div><strong>Slot:</strong> {auditionDate}</div>
                <div><strong>Venue:</strong> {studioLocation}</div>
              </div>
              {sendResult?.error && (
                <div style={{ padding: "10px 14px", borderRadius: "10px", backgroundColor: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.35)", color: "#fca5a5", fontSize: "12px" }}>
                  {sendResult.error}
                </div>
              )}
              <button
                type="button"
                onClick={handleDispatchCallback}
                disabled={isSending}
                className="btn-cinema-gold"
                style={{ height: "48px", borderRadius: "12px", fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              >
                <Send size={15} />
                {isSending ? "DISPATCHING LIVE EMAIL..." : "SEND REAL CALLBACK EMAIL NOW"}
              </button>
            </div>
          )}

          {step === 4 && (
            <div style={{ padding: "20px", borderRadius: "16px", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.35)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#34d399", fontWeight: 800, fontSize: "16px", marginBottom: "8px" }}>
                <CheckCircle2 size={20} /> Callback Email Delivered!
              </div>
              <div style={{ fontSize: "12px", color: "#d1d5db", fontFamily: "monospace" }}>
                Recipient: {recipientEmail}<br />
                Provider: {sendResult?.provider || "resend / nodemailer"}<br />
                Message ID: {sendResult?.id || "confirmed"}
              </div>
            </div>
          )}
        </div>

        <div style={{ padding: "16px 28px", borderTop: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#6b7280" }}>POWERED BY /API/NOTIFICATIONS/EMAIL</span>
          <div style={{ display: "flex", gap: "10px" }}>
            {step > 1 && (
              <button type="button" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)} style={{ height: "38px", padding: "0 16px", borderRadius: "999px", backgroundColor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "#d1d5db", cursor: "pointer", fontSize: "11px", fontFamily: "monospace", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={13} /> BACK
              </button>
            )}
            {step < 3 ? (
              <button type="button" onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)} className="btn-cinema-gold" style={{ height: "38px", padding: "0 20px", fontSize: "11px" }}>
                NEXT STEP <ArrowRight size={13} />
              </button>
            ) : (
              <button type="button" onClick={onClose} className="btn-cinema-gold" style={{ height: "38px", padding: "0 20px", fontSize: "11px" }}>
                CLOSE <CheckCircle2 size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
