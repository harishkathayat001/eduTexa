import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { escapeHtml } from "@/lib/email-html";

// Needed for `output: "export"` so Next.js is happy with this route handler.
// (GitHub Pages will not run API handlers anyway; this is just to allow the build.)
export const dynamic = "force-static";

type Body = { email?: string };

function isConfigured(): boolean {
  return Boolean(
    process.env.CONTACT_TO_EMAIL && process.env.SMTP_USER && process.env.SMTP_PASS,
  );
}

export async function GET() {
  return NextResponse.json(
    { message: "Newsletter signup accepts POST only." },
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

  const email = (body.email ?? "").trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (email.length > 254) {
    return NextResponse.json({ error: "Email is too long." }, { status: 400 });
  }

  if (!isConfigured()) {
    return NextResponse.json(
      {
        error:
          "Mail is not configured. Copy .env.example to .env and set CONTACT_TO_EMAIL, SMTP_USER, and SMTP_PASS.",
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

  const safe = escapeHtml(email);
  const subject = `[EduTexa] Newsletter signup: ${email}`;

  try {
    await transporter.sendMail({
      from:
        process.env.SMTP_FROM ||
        `"EduTexa website" <${process.env.SMTP_USER}>`,
      to,
      replyTo: email,
      subject,
      text: `Someone subscribed to the newsletter on the website.\n\nEmail: ${email}\n`,
      html: `
        <p><b>Newsletter signup</b> (website form)</p>
        <p><b>Email:</b> ${safe}</p>
      `,
    });
  } catch (e) {
    console.error("Newsletter mail error:", e);
    return NextResponse.json(
      { error: "Could not complete signup. Try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
