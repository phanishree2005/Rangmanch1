import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const [users, kycs, escrows, castings, applications] = await Promise.all([
      prisma.userProfile.count(),
      prisma.kycVerification.count(),
      prisma.escrowTransaction.count(),
      prisma.castingCall.count(),
      prisma.castingApplication.count(),
    ]);

    const lockedEscrowAgg = await prisma.escrowTransaction.aggregate({
      where: { status: "locked" },
      _sum: { amountInr: true },
    });

    return NextResponse.json({
      ok: true,
      database: "connected",
      counts: {
        users,
        kycVerifications: kycs,
        escrowTransactions: escrows,
        castingCalls: castings,
        castingApplications: applications,
      },
      totalLockedEscrowInr: lockedEscrowAgg._sum.amountInr || 0,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database unavailable";
    return NextResponse.json(
      {
        ok: false,
        database: "unreachable_or_paused",
        error: message,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  }
}
