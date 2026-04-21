import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { answers } = await req.json();
  await new Promise((r) => setTimeout(r, 600));

  const goal = answers?.["0"] ?? "";
  const isAntiAging = goal.toLowerCase().includes("anti");

  const result = {
    greeting: isAntiAging
      ? "Your anti-aging profile calls for a strategic, layered approach. Here is the personalized plan your skin has been waiting for."
      : "Welcome to your Lumina journey. Based on your profile, we have curated a treatment plan that perfectly aligns with your goals and lifestyle.",
    personalizedPlan: {
      primary: isAntiAging
        ? {
            name: "Morpheus8 RF Microneedling",
            why: "The gold standard for skin tightening and collagen regeneration. Three sessions spaced 6 weeks apart will deliver remarkable, long-lasting results.",
            price: "From $1,400",
            slug: "morpheus8",
          }
        : {
            name: "Halo Laser Resurfacing",
            why: "Delivers the most comprehensive skin transformation in a single session — addressing tone, texture, and radiance simultaneously.",
            price: "From $1,800",
            slug: "halo-laser",
          },
      complementary: [
        {
          name: "HydraFacial Deluxe",
          why: "Ideal as a monthly maintenance treatment to prolong results and maintain optimal skin hydration.",
          slug: "hydrafacial-deluxe",
        },
        {
          name: "Luminescence IV Drip",
          why: "Amplifies results from within — clients who add this to their protocol report dramatically accelerated improvement.",
          slug: "luminescence-iv",
        },
      ],
    },
    lifestyleTip: isAntiAging
      ? "Retinol and peptide serums will significantly extend the life of your results — ask our team for medical-grade recommendations at your consultation."
      : "Introduce a medical-grade SPF 50 into your daily routine and avoid direct sun exposure for two weeks post-treatment for maximum longevity.",
    bookingCTA: "Your complimentary consultation is the next step — we will confirm these recommendations and customize your protocol in person.",
  };

  return NextResponse.json(result);
}
