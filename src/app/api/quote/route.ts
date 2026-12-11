import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { quoteFormSchema } from "@/lib/validation";
import { siteConfig } from "@/config/site";

const ALLOWED_FILE_EXTENSIONS = [".pdf", ".dwg", ".dxf", ".png", ".jpg", ".jpeg", ".webp"];

export async function POST(req: NextRequest) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "local";

    const rate = checkRateLimit(`quote:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many quotation requests from this address. Please try again shortly.",
        },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Honeypot check
    if (typeof body?.website === "string" && body.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission detected." },
        { status: 400 }
      );
    }

    const parsed = quoteFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed. Please review the highlighted fields.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.attachmentName) {
      const lower = data.attachmentName.toLowerCase();
      const validExt = ALLOWED_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!validExt) {
        return NextResponse.json(
          {
            ok: false,
            error: "Unsupported file format. Accepted types: PDF, DWG, DXF, PNG, JPG, WEBP.",
          },
          { status: 400 }
        );
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.QUOTE_RECIPIENT_EMAIL || siteConfig.contact.email;
    const fromEmail = process.env.QUOTE_FROM_EMAIL || "SHA CoolEase LTD <noreply@shacoolease.co.uk>";

    // Resend-ready production dispatch when credentials are configured
    if (resendKey && recipient) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          reply_to: data.email,
          subject: `[SHA CoolEase LTD Quote] ${data.service} — ${data.company}`,
          text: [
            `Name: ${data.name}`,
            `Company: ${data.company}`,
            `Email: ${data.email}`,
            `Telephone: ${data.telephone}`,
            `Service: ${data.service}`,
            `Industry: ${data.industry}`,
            `Location: ${data.location}`,
            `Timeline: ${data.timeline}`,
            `Preferred Contact: ${data.preferredContact}`,
            data.attachmentName ? `Attachment Reference: ${data.attachmentName}` : null,
            "",
            "Project Brief:",
            data.description,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Validation succeeded, but the email relay rejected delivery. Please contact us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        deliveryMode: "live",
        reference: `SHC-${Date.now().toString(36).toUpperCase()}`,
        message: "Your engineering enquiry has been transmitted to the SHA CoolEase LTD team.",
      });
    }

    // Explicit documented development mode: never claim live email delivery without credentials
    return NextResponse.json({
      ok: true,
      deliveryMode: "development",
      reference: `DEV-${Date.now().toString(36).toUpperCase()}`,
      message:
        "Development mode active: your enquiry passed full server-side validation, but RESEND_API_KEY is not configured so no external email was dispatched.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request payload." }, { status: 400 });
  }
}
