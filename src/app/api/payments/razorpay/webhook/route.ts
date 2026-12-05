import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;

    if (!webhookSecret || !signature) {
      return NextResponse.json(
        { error: "Missing Razorpay webhook signature or secret." },
        { status: 400 }
      );
    }

    const expected = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    if (expected !== signature) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const eventType = String(event?.event || "");
    const paymentEntity = event?.payload?.payment?.entity;
    const orderId = paymentEntity?.order_id ? String(paymentEntity.order_id) : null;
    const paymentId = paymentEntity?.id ? String(paymentEntity.id) : null;

    if (orderId && (eventType === "payment.captured" || eventType === "order.paid")) {
      await prisma.escrowTransaction
        .update({
          where: { razorpayOrderId: orderId },
          data: {
            razorpayPaymentId: paymentId || undefined,
            status: "locked",
          },
        })
        .catch(() => {});
    } else if (orderId && eventType === "refund.processed") {
      await prisma.escrowTransaction
        .update({
          where: { razorpayOrderId: orderId },
          data: { status: "released" },
        })
        .catch(() => {});
    }

    return NextResponse.json({ ok: true, event: eventType });
  } catch {
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 400 });
  }
}
