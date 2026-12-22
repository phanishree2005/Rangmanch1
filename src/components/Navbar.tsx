"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Sparkles,
  Film,
  Search,
  User,
  LogOut,
  Settings,
} from "lucide-react";
import { useUser, useAuthStore, getDashboardRoute } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useUser();
  const { logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setAccountMenuOpen(false);
    setMobileOpen(false);
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#040406]/95 backdrop-blur-2xl border-b border-white/[0.08]">
      <div className="cinema-container" style={{height:'80px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#b89242] via-[#d4af61] to-[#f4e2b8] flex items-center justify-center font-bold text-black text-base shadow-[0_0_20px_rgba(212,175,97,0.4)] group-hover:scale-105 transition-transform">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-cinema font-black text-2xl tracking-wider text-white group-hover:text-[#f4e2b8] transition-colors leading-none">
              RANGMANCH
            </span>
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#d4af61] uppercase mt-1">
              CINEMA &amp; OTT CASTING
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-9 text-xs font-semibold uppercase tracking-wider text-neutral-300">
          <Link
            href="/"
            className={`hover:text-[#f4e2b8] transition-colors py-2 relative ${
              pathname === "/" ? "text-[#d4af61] font-bold" : ""
            }`}
          >
            <span>Home</span>
            {pathname === "/" && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af61] rounded-full shadow-[0_0_8px_#d4af61]" />
            )}
          </Link>
          <Link
            href="/casting-calls"
            className={`hover:text-[#f4e2b8] transition-colors py-2 relative ${
              pathname.startsWith("/casting-calls") ? "text-[#d4af61] font-bold" : ""
            }`}
          >
            <span>Casting Calls</span>
            {pathname.startsWith("/casting-calls") && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af61] rounded-full shadow-[0_0_8px_#d4af61]" />
            )}
          </Link>
          <Link
            href="/talent"
            className={`hover:text-[#f4e2b8] transition-colors py-2 relative ${
              pathname.startsWith("/talent") ? "text-[#d4af61] font-bold" : ""
            }`}
          >
            <span>Performers</span>
            {pathname.startsWith("/talent") && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af61] rounded-full shadow-[0_0_8px_#d4af61]" />
            )}
          </Link>
          <Link
            href="/dashboard/talent"
            className={`hover:text-[#f4e2b8] transition-colors py-2 relative flex items-center gap-1.5 ${
              pathname.startsWith("/dashboard") ? "text-[#d4af61] font-bold" : ""
            }`}
          >
            <span>Upload Reel &amp; Studio</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af61] animate-pulse" />
            {pathname.startsWith("/dashboard") && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af61] rounded-full shadow-[0_0_8px_#d4af61]" />
            )}
          </Link>
          <Link
            href="/verification"
            className={`hover:text-[#f4e2b8] transition-colors py-2 relative ${
              pathname.startsWith("/verification") ? "text-[#d4af61] font-bold" : ""
            }`}
          >
            <span>Verified Guild</span>
            {pathname.startsWith("/verification") && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d4af61] rounded-full shadow-[0_0_8px_#d4af61]" />
            )}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          {/* Search Icon */}
          <Link
            href="/casting-calls"
            className="text-neutral-400 hover:text-white transition-colors p-1.5"
            aria-label="Search"
          >
            <Search size={18} />
          </Link>

          {/* Notifications Icon with Badge & Popover (Feature #27) */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative cursor-pointer text-neutral-400 hover:text-white transition-colors p-1.5 bg-transparent border-none flex items-center justify-center"
              aria-label="View Audition Notices"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className="absolute top-1 right-0.5 w-3.5 h-3.5 rounded-full bg-[#d4af61] text-[9px] font-bold flex items-center justify-center text-black">
                3
              </span>
            </button>

            {/* Notification Dropdown Panel */}
            {notifOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "42px",
                  right: "-20px",
                  width: "360px",
                  backgroundColor: "#0a0a12",
                  border: "1px solid rgba(212,175,97,0.3)",
                  borderRadius: "16px",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.85), 0 0 25px rgba(212,175,97,0.15)",
                  padding: "16px",
                  zIndex: 100,
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                  <div style={{ fontSize: "11px", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.15em", color: "#d4af61", fontWeight: 700 }}>
                    Audition Notices &amp; Feedback
                  </div>
                  <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "9999px", backgroundColor: "rgba(212,175,97,0.15)", color: "#d4af61" }}>
                    3 New
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <Link
                    href="/dashboard/talent"
                    onClick={() => setNotifOpen(false)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      backgroundColor: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(212,175,97,0.2)",
                      textDecoration: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#d4af61" }}>✦ Shortlist: Antim Prahar</span>
                      <span style={{ fontSize: "9px", color: "#777" }}>2h ago</span>
                    </div>
                    <p style={{ fontSize: "11px", color: "#b0b0c0", margin: 0, lineHeight: 1.4 }}>
                      Starlight Casting Co. confirmed you for Round 2 Callback. View official notice.
                    </p>
                  </Link>

                  <Link
                    href="/dashboard/talent"
                    onClick={() => setNotifOpen(false)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      backgroundColor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      textDecoration: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#818cf8" }}>✦ Honorably Retained: Manto</span>
                      <span style={{ fontSize: "9px", color: "#777" }}>1d ago</span>
                    </div>
                    <p style={{ fontSize: "11px", color: "#b0b0c0", margin: 0, lineHeight: 1.4 }}>
                      Constructive feedback and priority repertory status granted by Atul Kumar.
                    </p>
                  </Link>

                  <Link
                    href="/dashboard/talent"
                    onClick={() => setNotifOpen(false)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      backgroundColor: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      textDecoration: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#34d399" }}>✦ Live Callback: Tata Motors</span>
                      <span style={{ fontSize: "9px", color: "#777" }}>3d ago</span>
                    </div>
                    <p style={{ fontSize: "11px", color: "#b0b0c0", margin: 0, lineHeight: 1.4 }}>
                      Virtual Green Room audition confirmed for 3:30 PM with Shakun Batra.
                    </p>
                  </Link>
                </div>

                <Link
                  href="/dashboard/talent"
                  onClick={() => setNotifOpen(false)}
                  style={{
                    textAlign: "center",
                    fontSize: "11px",
                    fontFamily: "monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "#d4af61",
                    textDecoration: "none",
                    paddingTop: "6px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  Open Full Notices Center →
                </Link>
              </div>
            )}
          </div>

          {/* Dynamic User Account Menu / Avatar */}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                title={`${user.name} (${user.email})`}
                className="w-9 h-9 rounded-full overflow-hidden border border-[#d4af61]/70 shrink-0 hover:scale-105 hover:border-[#d4af61] transition-all cursor-pointer bg-[#12121c] flex items-center justify-center p-0"
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-extrabold text-[#d4af61]">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                )}
              </button>

              {accountMenuOpen && (
                <div
                  style={{
                    position: "absolute",
                    top: "44px",
                    right: "0",
                    width: "240px",
                    backgroundColor: "#0a0a12",
                    border: "1px solid rgba(212,175,97,0.35)",
                    borderRadius: "14px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.88)",
                    padding: "12px",
                    zIndex: 110,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px",
                  }}
                >
                  <div className="pb-2 mb-1 border-b border-white/10">
                    <div className="text-xs font-bold text-white truncate">{user.name}</div>
                    <div className="text-[10px] font-mono text-neutral-400 truncate">{user.email}</div>
                  </div>
                  <Link
                    href={getDashboardRoute(user.role)}
                    onClick={() => setAccountMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-neutral-200 hover:bg-white/5"
                  >
                    <User size={14} className="text-[#d4af61]" />
                    <span>My Studio Dashboard</span>
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setAccountMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-neutral-200 hover:bg-white/5"
                  >
                    <Settings size={14} className="text-[#d4af61]" />
                    <span>Change Profile Photo &amp; Settings</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 text-left w-full border-none bg-transparent cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              title="Sign In"
              className="w-8 h-8 rounded-full border border-[#d4af61]/50 shrink-0 hover:border-[#d4af61] transition-all flex items-center justify-center text-[#d4af61] bg-white/5"
            >
              <User size={15} />
            </Link>
          )}

          {/* Audition Now CTA Button */}
          <Link
            href="/casting-calls"
            className="btn-cinema-gold text-xs py-2.5 px-6 shrink-0 hidden sm:inline-flex"
          >
            <span>Audition Now</span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-neutral-300 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#08080c] border-b border-white/10 px-6 py-6 space-y-4 text-xs font-semibold uppercase tracking-wider">
          <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2 text-white">Home</Link>
          <Link href="/casting-calls" onClick={() => setMobileOpen(false)} className="block py-2 text-neutral-300 hover:text-white">Casting Calls</Link>
          <Link href="/talent" onClick={() => setMobileOpen(false)} className="block py-2 text-neutral-300 hover:text-white">Performers</Link>
          <Link href="/dashboard/talent" onClick={() => setMobileOpen(false)} className="block py-2 text-[#d4af61] font-bold">Upload Reel &amp; Studio</Link>
          <Link href="/verification" onClick={() => setMobileOpen(false)} className="block py-2 text-neutral-300 hover:text-white">Verified Guild</Link>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            {user ? (
              <>
                <div className="text-[11px] font-mono text-[#d4af61]">
                  SIGNED IN: {user.name} ({user.email})
                </div>
                <Link href="/settings" onClick={() => setMobileOpen(false)} className="btn-cinema-gold py-3 justify-center">
                  Change Profile Photo &amp; Settings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-cinema-ghost py-3 justify-center text-rose-400 border-rose-500/30"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/dashboard/talent" onClick={() => setMobileOpen(false)} className="btn-cinema-gold py-3 justify-center">Performer Media Vault</Link>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-cinema-ghost py-3 justify-center">Sign In</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
