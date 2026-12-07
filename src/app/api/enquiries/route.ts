import { NextResponse } from "next/server";
import { createEnquiryRecord } from "@/lib/services/boutique.service";
import type { Enquiry } from "@/types/boutique";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Enquiry>;
    if (!body.customerName?.trim() || !body.phone?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, and message are required." },
        { status: 400 }
      );
    }

    const enquiry: Enquiry = {
      id: `enq-${Date.now()}`,
      type: body.type ?? "general",
      customerName: body.customerName.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim() || undefined,
      referenceItemName: body.referenceItemName?.trim() || undefined,
      message: body.message.trim(),
      status: "new",
      createdAt: new Date().toISOString(),
    };

    const saved = await createEnquiryRecord(enquiry);
    return NextResponse.json({ enquiry: saved }, { status: 201 });
  } catch (err) {
    console.error("[Enquiries POST]", err);
    return NextResponse.json(
      { error: "Could not submit enquiry." },
      { status: 500 }
    );
  }
}
