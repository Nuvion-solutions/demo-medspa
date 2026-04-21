import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { concerns } = await req.json();

  await new Promise((r) => setTimeout(r, 800));

  const hasAging = concerns?.some((c: string) =>
    ["Fine Lines", "Skin Laxity"].includes(c)
  );
  const hasPigment = concerns?.some((c: string) =>
    ["Hyperpigmentation", "Dullness"].includes(c)
  );

  const result = {
    skinScore: hasAging ? 6.2 : hasPigment ? 6.8 : 7.1,
    skinAssessment: hasAging
      ? "Your skin shows early signs of intrinsic and extrinsic aging, with loss of elasticity and dynamic line formation. The underlying skin quality is strong — with targeted collagen-stimulating treatments, significant reversal is achievable within 3-6 months."
      : "Your skin presents textural irregularities and mild photodamage consistent with Miami's UV environment. With the right resurfacing protocol, a dramatically clearer and more luminous complexion is well within reach.",
    primaryConcerns: concerns?.slice(0, 3) ?? ["Fine Lines", "Dullness"],
    recommendedTreatments: [
      {
        name: hasAging ? "Morpheus8 RF Microneedling" : "Halo Laser Resurfacing",
        reason: hasAging
          ? "The gold standard for skin tightening and collagen regeneration — targets laxity and fine lines at the source."
          : "Simultaneously addresses tone, texture, and hyperpigmentation for maximum impact in a single session.",
        urgency: "essential",
        slug: hasAging ? "morpheus8" : "halo-laser",
      },
      {
        name: hasPigment ? "BBL Photofacial" : "HydraFacial Deluxe",
        reason: hasPigment
          ? "Targets pigmentation and redness at the cellular level for a cleared, even complexion."
          : "Establishes a healthy hydration baseline and amplifies the results of more intensive treatments.",
        urgency: "recommended",
        slug: hasPigment ? "bbl-photofacial" : "hydrafacial-deluxe",
      },
      {
        name: "Luminescence IV Drip",
        reason: "High-dose glutathione and vitamin C delivered intravenously amplifies skin results from within.",
        urgency: "optional",
        slug: "luminescence-iv",
      },
    ],
    nextSteps:
      "We recommend scheduling a complimentary in-clinic consultation to confirm these findings and personalize your treatment protocol. Results are highly achievable with the right approach.",
  };

  return NextResponse.json(result);
}
