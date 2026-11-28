import { NextResponse } from "next/server";

export async function POST(req: Request) {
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

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "RESEND_API_KEY is not configured." },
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
      id: data.id,
      to,
      subject,
    });
  } catch {
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
