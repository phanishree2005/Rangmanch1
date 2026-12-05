"use client";

import { useState } from "react";
import { X, Megaphone, CheckCircle2, Sparkles } from "lucide-react";

interface PostCastingCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: (casting: Record<string, unknown>) => void;
}

export default function PostCastingCallModal({
  isOpen,
  onClose,
  onCreated,
}: PostCastingCallModalProps) {
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [studio, setStudio] = useState("Rangmanch Originals");
  const [location, setLocation] = useState("Mumbai, India");
  const [roleType, setRoleType] = useState("Lead Role");
  const [budget, setBudget] = useState("₹15L - ₹30L");
  const [deadline, setDeadline] = useState("2026-12-31");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!title.trim() || !project.trim()) {
      setError("Please enter both the Role Title and Project Name.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/castings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          project,
          studio,
          location,
          roleType,
          budget,
          deadline,
          description,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setError(data?.error || "Could not save casting call.");
      } else {
        setCreatedId(data.casting?.id || "LIVE");
        onCreated?.(data.casting);
      }
    } catch {
      setError("Network error while saving casting call.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <div
        className="modal-panel"
        style={{
          maxWidth: "640px",
          width: "100%",
          background: "linear-gradient(180deg, #101018 0%, #09090e 100%)",
          border: "1px solid rgba(212, 175, 97, 0.4)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ height: "3px", background: "linear-gradient(90deg, transparent, #d4af61, #fde68a, #d4af61, transparent)" }} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 26px", borderBottom: "1px solid rgba(255,255,255,0.08)", backgroundColor: "#0d0d14" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "rgba(212,175,97,0.16)", border: "1px solid rgba(212,175,97,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#d4af61" }}>
              <Megaphone size={18} />
            </div>
            <div>
              <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#d4af61", letterSpacing: "0.16em", display: "block" }}>
                LIVE SUPABASE POSTGRES • /API/CASTINGS
              </span>
              <h2 className="font-cinema" style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                Post Live Casting Call
              </h2>
            </div>
          </div>
          <button onClick={onClose} style={{ width: "34px", height: "34px", borderRadius: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#a0a0b0", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "24px 26px" }}>
          {createdId ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center", padding: "12px 0" }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", color: "#34d399" }}>
                <CheckCircle2 size={28} />
              </div>
              <h3 className="font-cinema" style={{ margin: 0, color: "#fff", fontSize: "20px" }}>
                Casting Call Published to Postgres!
              </h3>
              <p style={{ margin: 0, fontSize: "12px", color: "#9ca3af", fontFamily: "monospace" }}>
                Record ID: {createdId} • Escrow-Verified Badge Active
              </p>
              <button onClick={onClose} className="btn-cinema-gold" style={{ height: "44px", borderRadius: "12px", fontSize: "12px" }}>
                DONE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {error && (
                <div style={{ padding: "10px 14px", borderRadius: "10px", backgroundColor: "rgba(248,113,113,0.12)", border: "1px solid rgba(248,113,113,0.35)", color: "#fca5a5", fontSize: "12px" }}>
                  {error}
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>ROLE TITLE *</label>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Inspector Vikram" style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>PROJECT / FILM *</label>
                  <input value={project} onChange={(e) => setProject(e.target.value)} placeholder="e.g. Operation Malabar" style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>STUDIO</label>
                  <input value={studio} onChange={(e) => setStudio(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>LOCATION</label>
                  <input value={location} onChange={(e) => setLocation(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>ROLE TYPE</label>
                  <input value={roleType} onChange={(e) => setRoleType(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>REMUNERATION</label>
                  <input value={budget} onChange={(e) => setBudget(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
                <div>
                  <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>DEADLINE</label>
                  <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "10px", fontFamily: "monospace", color: "#9ca3af", display: "block", marginBottom: "5px" }}>CHARACTER BRIEF</label>
                <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe age, language/dialect, and dramatic arc..." style={{ width: "100%", padding: "10px 12px", borderRadius: "10px", backgroundColor: "#06060b", border: "1px solid rgba(255,255,255,0.14)", color: "#fff", fontSize: "13px" }} />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-cinema-gold" style={{ height: "46px", borderRadius: "12px", fontSize: "12px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <Sparkles size={15} />
                {isSubmitting ? "PUBLISHING TO POSTGRES..." : "PUBLISH LIVE CASTING CALL"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
