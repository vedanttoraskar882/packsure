import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/site-content";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Please keep your name under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(180, "Email address is too long."),
  company: z.string().trim().max(120).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  businessType: z.string().trim().max(120).optional().default(""),
  plan: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
  website: z.string().optional().default(""), // honeypot
  startedAt: z.number().optional(),
});

// Lightweight in-memory rate limit per IP for serverless instances.
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 5;
  const existing = rateLimitStore.get(ip);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }

  existing.count += 1;
  rateLimitStore.set(ip, existing);
  return existing.count > maxRequests;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        status: "error",
        message: "Too many enquiries from this connection. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: "error",
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        status: "error",
        message: "Please check your details and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot or implausibly fast submission
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        status: "error",
        message: "Submission rejected.",
      },
      { status: 400 }
    );
  }

  if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 800) {
    return NextResponse.json(
      {
        ok: false,
        status: "error",
        message: "Please take a moment before submitting the form.",
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();

  const summaryText = [
    "New PackSure AI demo enquiry",
    "",
    `Name: ${data.name}`,
    `Work email: ${data.email}`,
    data.company ? `Company: ${data.company}` : "Company: —",
    data.phone ? `Phone: ${data.phone}` : "Phone: —",
    data.businessType ? `Business type: ${data.businessType}` : "Business type: —",
    data.plan ? `Plan of interest: ${data.plan}` : "Plan of interest: —",
    "",
    "Message:",
    data.message || "(none provided)",
  ].join("\n");

  // Option 1: Resend API
  if (resendApiKey && fromEmail && toEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `PackSure AI demo enquiry — ${data.name}`,
          text: summaryText,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            status: "error",
            message: `We could not deliver your enquiry right now. Please email ${SITE_CONFIG.publicEmail} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        status: "confirmed",
        message:
          "Thank you. Your demo enquiry has been sent to the PackSure AI team.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          status: "error",
          message: `We could not deliver your enquiry right now. Please email ${SITE_CONFIG.publicEmail} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Option 2: Generic HTTPS webhook endpoint
  if (webhookUrl) {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers["x-packsure-secret"] = webhookSecret;
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          source: "packsure-ai-website",
          submittedAt: new Date().toISOString(),
          name: data.name,
          email: data.email,
          company: data.company,
          phone: data.phone,
          businessType: data.businessType,
          plan: data.plan,
          message: data.message,
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            ok: false,
            status: "error",
            message: `We could not deliver your enquiry right now. Please email ${SITE_CONFIG.publicEmail} directly.`,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        status: "confirmed",
        message:
          "Thank you. Your demo enquiry has been received by the PackSure AI team.",
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          status: "error",
          message: `We could not deliver your enquiry right now. Please email ${SITE_CONFIG.publicEmail} directly.`,
        },
        { status: 502 }
      );
    }
  }

  // Unconfigured preview environment — never fake confirmation.
  return NextResponse.json(
    {
      ok: false,
      status: "unconfigured",
      message: `Live form delivery is not yet configured in this preview. Please send your enquiry to ${SITE_CONFIG.publicEmail} using the draft button below.`,
    },
    { status: 503 }
  );
}
