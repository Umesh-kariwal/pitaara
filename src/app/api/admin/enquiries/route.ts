import { NextResponse } from "next/server";
import { updateEnquiryStatusById } from "@/lib/services/boutique.service";
import type { EnquiryStatus } from "@/types/boutique";

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: EnquiryStatus;
    };
    if (!body.id || !body.status) {
      return NextResponse.json(
        { error: "Enquiry id and status are required." },
        { status: 400 }
      );
    }
    await updateEnquiryStatusById(body.id, body.status);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin Enquiries PATCH]", err);
    return NextResponse.json(
      { error: "Failed to update enquiry." },
      { status: 500 }
    );
  }
}
