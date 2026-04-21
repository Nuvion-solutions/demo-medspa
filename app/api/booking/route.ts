import { NextRequest, NextResponse } from "next/server";

const bookings: unknown[] = [];

const messages = [
  "We are thrilled to welcome you to Lumina, {name}. Your {treatment} appointment is confirmed for {date} at {time}. Our team is already preparing your personalized treatment protocol. Please arrive 15 minutes early to complete your client profile — complimentary champagne will be waiting.",
  "Welcome to the Lumina family, {name}. You have made an exceptional choice. We have reserved {date} at {time} for your {treatment} exclusively. Expect a brief pre-treatment consultation with Dr. Reyes to ensure every detail is perfectly tailored.",
  "{name}, your journey to the future of you begins on {date} at {time}. Your {treatment} has been confirmed. Our concierge team will reach out 24 hours prior with personalized preparation instructions.",
];

export async function POST(req: NextRequest) {
  const body = await req.json();
  await new Promise((r) => setTimeout(r, 500));

  bookings.push({ ...body, id: Date.now(), createdAt: new Date().toISOString() });

  const template = messages[Math.floor(Math.random() * messages.length)];
  const firstName = (body.name as string)?.split(" ")[0] ?? "Valued Client";

  const confirmation = template
    .replace("{name}", firstName)
    .replace("{treatment}", body.treatment ?? "treatment")
    .replace("{date}", body.preferredDate ?? "your selected date")
    .replace("{time}", body.preferredTime ?? "your selected time");

  return NextResponse.json({ success: true, confirmation });
}
