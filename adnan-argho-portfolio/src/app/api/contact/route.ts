import { NextResponse } from "next/server";
import { z } from "zod";
import { EMAIL } from "@/lib/data";
import { db } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.email().max(160),
  message: z.string().trim().min(10, "Message is too short").max(2000),
  website: z.string().optional(), // honeypot — humans never fill this
});

/** Sends through Resend. Returns false when RESEND_API_KEY is not set. */
async function sendEmail(m: { name: string; email: string; message: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || EMAIL],
      reply_to: m.email,
      subject: `Portfolio: ${m.name.replace(/\s+/g, " ")}`,
      text: `${m.message}\n\n${m.name}\n${m.email}`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return true;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Validation failed" },
        { status: 400 }
      );
    }

    // Honeypot filled → silently accept, never store (spam bot)
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const { name, email, message } = parsed.data;

    // Either one is enough: an email outage must not lose the message, and
    // hosts without a writable database can still deliver by email.
    const results = await Promise.allSettled([
      db.message.create({ data: { name, email, message } }),
      sendEmail({ name, email, message }),
    ]);
    for (const r of results) {
      if (r.status === "rejected") console.error("[CONTACT_API]", r.reason);
    }
    const [saved, emailed] = results;
    const delivered =
      saved.status === "fulfilled" || (emailed.status === "fulfilled" && emailed.value);
    if (!delivered) throw new Error("Message was neither saved nor emailed");

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[CONTACT_API]", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong" },
      { status: 500 }
    );
  }
}
