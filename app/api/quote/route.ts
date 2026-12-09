import { NextResponse } from "next/server";

interface QuotePayload {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuotePayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const projectType = (body.projectType || "").trim();
    const budget = (body.budget || "").trim();
    const message = (body.message || "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!projectType || !budget || message.length < 10) {
      return NextResponse.json(
        { error: "Please complete project type, budget, and scope details." },
        { status: 400 }
      );
    }

    // Generate deterministic-looking reference ID for client confirmation.
    // Hook this handler to your CRM, Resend, SendGrid, or Webhook in production.
    const referenceId = `SC-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
