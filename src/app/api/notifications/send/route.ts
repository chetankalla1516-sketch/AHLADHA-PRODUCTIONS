import { NextRequest, NextResponse } from "next/server";
import { emailService } from "@/lib/email/resend";
import { z } from "zod";

const notificationSchema = z.object({
  to: z.string().email(),
  type: z.enum([
    "enquiry",
    "booking_confirmed",
    "booking_reminder",
    "payment_received",
    "gallery_ready",
    "quotation_sent",
    "invoice_sent",
    "selection_submitted",
    "selection_approved",
  ]),
  data: z.record(z.string(), z.any()),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = notificationSchema.parse(body);

    const result = await emailService.sendNotification(validatedData);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error?.message || "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: error.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
