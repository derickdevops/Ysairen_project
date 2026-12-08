import { NextRequest, NextResponse } from "next/server";
import { createLimiter, isAllowedOrigin, validateContact } from "@/lib/contact";

export const runtime = "nodejs";
const allowRequest = createLimiter();
const reply = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (
    !isAllowedOrigin(origin, request.headers.get("host"), process.env.SITE_URL)
  )
    return reply("This request could not be verified.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply("Use a JSON request.", 415);
  if (!allowRequest())
    return reply("Too many messages. Please try again in a minute.", 429);

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply("Please complete the form.", 400);
    const chunks: Uint8Array[] = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 24_000) {
        await reader.cancel();
        return reply("Message is too large.", 413);
      }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply("The form could not be read. Please try again.", 400);
  }

  const { data, errors } = validateContact(body);
  if (!data)
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  if (
    data.website ||
    !Number.isFinite(data.startedAt) ||
    Date.now() - data.startedAt < 3000 ||
    Date.now() - data.startedAt > 86_400_000
  )
    return reply(
      "Please wait a moment and try again, or refresh the page.",
      400,
    );

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL)
    return reply(
      "Email delivery is not configured yet. Please try again later.",
      503,
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `Portfolio enquiry: ${data.subject}`,
        text: `From: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok)
      return reply(
        "Your message could not be sent. Please try again later.",
        502,
      );
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id)
      return reply(
        "Email delivery could not be confirmed. Please try again later.",
        502,
      );
    return NextResponse.json({
      message: "Thank you. Your message has been accepted for delivery.",
    });
  } catch {
    return reply(
      "The email service is unavailable. Please try again later.",
      502,
    );
  }
}
