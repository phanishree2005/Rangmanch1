import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { checkRateLimit } from "@/lib/apiGuard";

export async function POST(req: Request) {
  const limited = checkRateLimit(req, "email_notify", 15, 60_000);
  if (limited) return limited;

  try {
    const body = await req.json();
    const to = String(body.to || "").trim();
    const subject = String(body.subject || "Rangmanch Studio Notification");
    const html = String(
      body.html ||
        `<p>Hello from <strong>Rangmanch Cinema Studio</strong>! Your casting update is ready.</p>`
    );

    if (!to || !to.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid recipient email address." },
        { status: 400 }
      );
    }

    // 1. Prefer Nodemailer (Gmail SMTP) when SMTP_USER + SMTP_PASS are configured (delivers to ANY email)
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (smtpUser && smtpPass && !smtpPass.includes("your_gmail_app_password")) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: `"Rangmanch Studio" <${smtpUser}>`,
        to,
        subject,
        html,
      });

      return NextResponse.json({
        ok: true,
        provider: "nodemailer_gmail",
        id: info.messageId,
        to,
        subject,
      });
    }

    // 2. Fallback to Resend API
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Neither SMTP_USER/SMTP_PASS nor RESEND_API_KEY is configured." },
        { status: 500 }
      );
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Rangmanch Studio <onboarding@resend.dev>",
        to: [to],
        subject,
        html,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { error: data?.message || "Resend email delivery failed.", details: data },
        { status: res.status }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: "resend",
      id: data.id,
      to,
      subject,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to send email.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
