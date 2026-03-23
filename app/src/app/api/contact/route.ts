import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { escapeHtml } from "@/lib/email-html";

// Needed for `output: "export"` so Next.js is happy with this route handler.
// (GitHub Pages will not run API handlers anyway; this is just to allow the build.)
export const dynamic = "force-static";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function isConfigured(): boolean {
  return Boolean(
    process.env.CONTACT_TO_EMAIL && process.env.SMTP_USER && process.env.SMTP_PASS,
  );
}

/** Avoid “404” in DevTools when something GETs /api/contact (browser prefetch, etc.). */
export async function GET() {
  return NextResponse.json(
    { message: "Contact endpoint accepts POST only (demo form submissions)." },
    { status: 405, headers: { Allow: "POST, OPTIONS" } },
  );
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || name.length > 200) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (!phone || phone.length > 40) {
    return NextResponse.json({ error: "Please enter your phone number." }, { status: 400 });
  }
  if (!message || message.length > 5000) {
    return NextResponse.json({ error: "Please enter a message." }, { status: 400 });
  }

  if (!isConfigured()) {
    return NextResponse.json(
      {
        error:
          "Mail is not configured. Copy .env.example to .env and set CONTACT_TO_EMAIL, SMTP_USER, and SMTP_PASS (Gmail: use an App Password).",
      },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL!;
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === "true";

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    message: escapeHtml(message).replace(/\n/g, "<br/>"),
  };

  const subject = `[EduTexa] Demo request from ${name}`;

  try {
    await transporter.sendMail({
      from:
        process.env.SMTP_FROM ||
        `"EduTexa website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: email,
      subject,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`,
      html: `
        <h2>New demo enquiry</h2>
        <p><b>Name:</b> ${safe.name}</p>
        <p><b>Email:</b> ${safe.email}</p>
        <p><b>Phone:</b> ${safe.phone}</p>
        <p><b>Message:</b></p>
        <p>${safe.message}</p>
      `,
    });
  } catch (e) {
    console.error("Contact mail error:", e);
    return NextResponse.json(
      { error: "Could not send email. Check SMTP settings and try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
