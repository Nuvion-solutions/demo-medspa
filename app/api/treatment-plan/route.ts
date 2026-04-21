import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { treatment, goals } = await req.json();
  await new Promise((r) => setTimeout(r, 600));

  return NextResponse.json({
    plan: {
      treatment: treatment ?? "Your Selected Treatment",
      sessions: 3,
      spacing: "6 weeks apart",
      totalInvestment: "From $4,200",
      expectedResults:
        "After your personalized multi-session protocol, you can expect significant improvement in skin texture, tone, and overall radiance — with results continuing to improve for up to 6 months post-final session.",
      maintenance: "Two maintenance treatments per year to preserve and extend your results.",
      goals: goals ?? [],
    },
  });
}
