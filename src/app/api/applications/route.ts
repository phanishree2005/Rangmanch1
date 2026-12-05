import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const applications = await prisma.castingApplication.findMany({
      where: email ? { applicantEmail: email.toLowerCase() } : undefined,
      orderBy: { createdAt: "desc" },
      include: { castingCall: true },
    });
    return NextResponse.json({ ok: true, applications });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch applications.";
    return NextResponse.json({ ok: false, error: message, applications: [] }, { status: 200 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const castingCallId = String(body.castingCallId || "").trim();
    const applicantName = String(body.applicantName || "").trim();
    const applicantEmail = String(body.applicantEmail || "").trim().toLowerCase();
    const portfolioUrl = body.portfolioUrl ? String(body.portfolioUrl).trim() : null;
    const auditionNote = body.auditionNote ? String(body.auditionNote).trim() : null;

    if (!castingCallId || !applicantName || !applicantEmail) {
      return NextResponse.json(
        { error: "castingCallId, applicantName, and applicantEmail are required." },
        { status: 400 }
      );
    }

    const application = await prisma.castingApplication.create({
      data: {
        castingCallId,
        applicantName,
        applicantEmail,
        portfolioUrl,
        auditionNote,
        status: "submitted",
      },
      include: { castingCall: true },
    });

    return NextResponse.json({ ok: true, application });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to submit application.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
