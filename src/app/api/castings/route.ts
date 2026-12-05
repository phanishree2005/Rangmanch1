import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const castings = await prisma.castingCall.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { applications: true } },
      },
    });
    return NextResponse.json({ ok: true, castings });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch casting calls.";
    return NextResponse.json({ ok: false, error: message, castings: [] }, { status: 200 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const project = String(body.project || "").trim();
    const studio = String(body.studio || "Rangmanch Studio").trim();
    const location = String(body.location || "Mumbai, India").trim();
    const roleType = String(body.roleType || "Lead Role").trim();
    const budget = String(body.budget || "₹12L - ₹25L").trim();
    const description = String(body.description || "").trim();
    const deadline = String(body.deadline || "2026-12-31").trim();

    if (!title || !project) {
      return NextResponse.json(
        { error: "Role title and project name are required." },
        { status: 400 }
      );
    }

    const casting = await prisma.castingCall.create({
      data: {
        title,
        project,
        studio,
        location,
        roleType,
        budget,
        description: description || `Casting call for ${title} in ${project}.`,
        deadline,
        escrowVerified: true,
      },
    });

    return NextResponse.json({ ok: true, casting });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create casting call.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
