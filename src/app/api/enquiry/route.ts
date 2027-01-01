import { NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  organization?: string;
  companySize?: string;
  projectName?: string;
  services?: string[];
  subServices?: string[];
  message?: string;
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const fullName = body.fullName?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!fullName || !email || !message) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fill in your name, email address, and project description.",
      },
      { status: 400 },
    );
  }

  const rowPayload = {
    timestamp: new Date().toISOString(),
    fullName,
    email,
    phone: body.phone?.trim() ?? "",
    organization: body.organization?.trim() ?? "",
    companySize: body.companySize?.trim() ?? "",
    projectName: body.projectName?.trim() ?? "",
    services: Array.isArray(body.services) ? body.services.join(", ") : "",
    subServices: Array.isArray(body.subServices)
      ? body.subServices.join(", ")
      : "",
    message,
  };

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rowPayload),
        redirect: "follow",
      });

      if (!sheetRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Could not save enquiry to Google Sheets. Please try again.",
          },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, syncedToSheet: true });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Network error while connecting to Google Sheets.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: true, syncedToSheet: false });
}
