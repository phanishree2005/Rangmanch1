import { NextResponse } from "next/server";

const rateMap = new Map<string, { count: number; resetAt: number }>();

/**
 * Lightweight sliding-window rate limiter to protect paid/quota APIs
 * (Gemini AI, Cashfree KYC, Resend/Nodemailer, Razorpay).
 */
export function checkRateLimit(
  req: Request,
  bucket: string,
  maxRequests = 20,
  windowMs = 60_000
): NextResponse | null {
  const forwarded = req.headers.get("x-forwarded-for") || "local";
  const ip = forwarded.split(",")[0].trim();
  const key = `${bucket}:${ip}`;
  const now = Date.now();

  const entry = rateMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateMap.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (entry.count >= maxRequests) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  entry.count += 1;
  return null;
}
