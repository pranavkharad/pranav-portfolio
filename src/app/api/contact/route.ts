import { NextResponse } from "next/server";
import { z } from "zod";
import { PROFILE } from "@/data/portfolio";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please add a short subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const recipient = process.env.CONTACT_TO_EMAIL || PROFILE.contact.email;
  const mailtoUrl =
    `mailto:${recipient}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          "Server-side email delivery is not configured yet (RESEND_API_KEY is unset). No message was sent. Please use the direct email option below to send your message reliably.",
        mailtoUrl,
        recipient,
      },
      { status: 503 }
    );
  }

  const fromAddress =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            "Email relay rejected the request. Your message was not delivered — please try emailing directly.",
          mailtoUrl,
          recipient,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Your message has been sent to Pranav. Thank you for reaching out.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          "Network error while sending your message. Please use the direct email link below.",
        mailtoUrl,
        recipient,
      },
      { status: 502 }
    );
  }
}
