export type Treatment = {
  slug: string;
  name: string;
  category: "Injectables" | "Laser & Energy" | "Skin Rejuvenation" | "IV & Wellness";
  tagline: string;
  description: string;
  price: string;
  duration: string;
  benefits: string[];
  image: string;
  featured?: boolean;
};

export const treatments: Treatment[] = [
  {
    slug: "botox-precision",
    name: "Botox Precision Treatment",
    category: "Injectables",
    tagline: "Effortless refinement, naturally yours.",
    description:
      "Our signature Botox treatment uses micro-precision injection techniques to soften dynamic wrinkles while preserving your natural expressiveness. Every unit is placed with surgical precision by our double board-certified practitioners.",
    price: "From $450",
    duration: "30-45 min",
    benefits: [
      "Smooths forehead lines, crow's feet, and frown lines",
      "Natural, refreshed results — never frozen",
      "No downtime required",
      "Results last 3-4 months",
      "Preventative benefits with regular treatments",
    ],
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80",
    featured: true,
  },
  {
    slug: "dermal-filler-sculpting",
    name: "Dermal Filler Sculpting",
    category: "Injectables",
    tagline: "Sculpted. Lifted. Luminous.",
    description:
      "Using the most advanced hyaluronic acid formulations, our filler sculpting service restores volume, defines contours, and lifts facial structures with an artist's eye. Each treatment is mapped to your unique anatomy.",
    price: "From $850",
    duration: "45-60 min",
    benefits: [
      "Restores youthful volume and contour",
      "Immediate, visible results",
      "Hyaluronic acid — reversible and biocompatible",
      "Results last 12-18 months",
      "Personalized mapping for each face",
    ],
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
    featured: true,
  },
  {
    slug: "lip-augmentation",
    name: "Lip Augmentation",
    category: "Injectables",
    tagline: "Define. Plump. Perfect.",
    description:
      "Achieve beautifully defined, naturally plump lips with our bespoke lip augmentation technique. We balance volume, symmetry, and definition for lips that look yours — just perfected.",
    price: "From $750",
    duration: "30-45 min",
    benefits: [
      "Natural fullness without overfilling",
      "Enhanced lip border definition",
      "Symmetry correction available",
      "Minimal bruising with our micro-cannula technique",
      "Results last 9-12 months",
    ],
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    featured: true,
  },
  {
    slug: "jawline-contouring",
    name: "Jawline Contouring",
    category: "Injectables",
    tagline: "Defined. Sharp. Commanding.",
    description:
      "Our jawline contouring protocol uses strategic filler placement to sharpen the mandibular angle, reduce jowling, and create a sculpted jaw profile that projects confidence from every angle.",
    price: "From $1,200",
    duration: "60 min",
    benefits: [
      "Sharper, more defined jaw angle",
      "Reduces jowling and marionette lines",
      "Results last 18-24 months with Radiesse",
      "Combined with Botox for masseteric slimming",
      "Male and female anatomy specialization",
    ],
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
  },
  {
    slug: "morpheus8",
    name: "Morpheus8 RF Microneedling",
    category: "Laser & Energy",
    tagline: "Remodel. Tighten. Transform.",
    description:
      "Morpheus8 combines fractional microneedling with radiofrequency energy to remodel collagen deep in the dermis and subdermal tissue. The result is tighter, smoother, more youthful skin from the inside out.",
    price: "From $1,400",
    duration: "60-90 min",
    benefits: [
      "Skin tightening and lifting",
      "Reduces fine lines, wrinkles, and acne scars",
      "Stimulates deep collagen remodeling",
      "Safe for all skin types and tones",
      "Results continue improving over 3 months",
    ],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
    featured: true,
  },
  {
    slug: "halo-laser",
    name: "Halo Laser Resurfacing",
    category: "Laser & Energy",
    tagline: "Your skin, re-written.",
    description:
      "The Halo hybrid fractional laser simultaneously targets the dermal and epidermal layers to correct tone, texture, discoloration, and fine lines. Often called the 'holy grail' of skin resurfacing.",
    price: "From $1,800",
    duration: "2-3 hours",
    benefits: [
      "Corrects sun damage and hyperpigmentation",
      "Reduces fine lines and large pores",
      "Improves overall skin texture and glow",
      "Measurable improvement after one session",
      "Minimal downtime compared to ablative lasers",
    ],
    image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&q=80",
    featured: true,
  },
  {
    slug: "bbl-photofacial",
    name: "BBL Photofacial",
    category: "Laser & Energy",
    tagline: "Light therapy. Luminous skin.",
    description:
      "BroadBand Light (BBL) harnesses intense pulsed light to target redness, broken capillaries, sun spots, and uneven skin tone — giving skin a cleared, luminous complexion with zero downtime.",
    price: "From $600",
    duration: "30-45 min",
    benefits: [
      "Clears sunspots and pigmentation",
      "Reduces redness and rosacea",
      "Stimulates collagen production",
      "No downtime — return same day",
      "Shown to reverse markers of skin aging at the DNA level",
    ],
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
  },
  {
    slug: "coolsculpting",
    name: "CoolSculpting Elite",
    category: "Laser & Energy",
    tagline: "Sculpt your silhouette.",
    description:
      "CoolSculpting Elite uses patented cryolipolysis technology to permanently eliminate stubborn fat cells in targeted areas. Dual applicators cut treatment time in half — delivering 20-25% fat reduction per session.",
    price: "From $900",
    duration: "35-75 min per area",
    benefits: [
      "Permanent fat cell elimination",
      "No surgery, no needles, no downtime",
      "FDA-cleared for 9 treatment areas",
      "20-25% fat reduction per session",
      "Results visible in 1-3 months",
    ],
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
  },
  {
    slug: "hydrafacial-deluxe",
    name: "HydraFacial Deluxe",
    category: "Skin Rejuvenation",
    tagline: "Glow from within.",
    description:
      "Our signature HydraFacial Deluxe includes the full 6-step protocol — cleanse, exfoliate, extract, hydrate, fuse, and protect — with Lumina-curated boosters for a customized glow unlike anything you have experienced.",
    price: "From $350",
    duration: "75 min",
    benefits: [
      "Immediate glow with zero downtime",
      "Deep pore cleansing and extraction",
      "Intense hydration and plumping",
      "Brightening and anti-aging boosters",
      "Suitable for all skin types",
    ],
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=800&q=80",
    featured: true,
  },
  {
    slug: "chemical-peel",
    name: "Chemical Peel Ritual",
    category: "Skin Rejuvenation",
    tagline: "Resurface. Reveal. Renew.",
    description:
      "Our curated chemical peel ritual is customized to your skin's specific needs — from gentle brightening peels to deeper resurfacing treatments, each precisely applied by our licensed aestheticians.",
    price: "From $280",
    duration: "45-60 min",
    benefits: [
      "Improved skin tone and texture",
      "Reduces hyperpigmentation and dark spots",
      "Minimizes fine lines and acne scarring",
      "Stimulates new cell turnover",
      "Customized peel depth per skin type",
    ],
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
  },
  {
    slug: "microdermabrasion",
    name: "Microdermabrasion",
    category: "Skin Rejuvenation",
    tagline: "Polished to perfection.",
    description:
      "A medical-grade diamond-tip microdermabrasion treatment that gently exfoliates the outermost skin layer, revealing brighter, smoother skin beneath. The perfect maintenance treatment between advanced procedures.",
    price: "From $220",
    duration: "45 min",
    benefits: [
      "Instantly brighter, smoother skin",
      "Reduces appearance of fine lines",
      "Minimizes pore appearance",
      "No downtime — return same day",
      "Enhances absorption of skincare products",
    ],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
  },
  {
    slug: "led-therapy",
    name: "LED Light Therapy",
    category: "Skin Rejuvenation",
    tagline: "Heal. Calm. Illuminate.",
    description:
      "Our medical-grade LED therapy uses targeted wavelengths of light to stimulate cellular repair, reduce inflammation, and boost collagen production. A deeply relaxing treatment with measurable skin benefits.",
    price: "From $180",
    duration: "30 min",
    benefits: [
      "Reduces inflammation and redness",
      "Stimulates collagen and elastin",
      "Calms acne and breakouts",
      "Deeply relaxing experience",
      "Enhances results of any treatment",
    ],
    image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=800&q=80",
  },
  {
    slug: "luminescence-iv",
    name: "Luminescence IV Drip",
    category: "IV & Wellness",
    tagline: "Glow from the inside out.",
    description:
      "Our signature IV formulation delivers high-dose glutathione, vitamin C, and brightening cofactors directly into the bloodstream for maximum bioavailability. Skin visibly brightens and radiates from within after just one session.",
    price: "From $350",
    duration: "45-60 min",
    benefits: [
      "Skin brightening from within",
      "Powerful antioxidant protection",
      "Immune system boost",
      "Immediate energy and vitality",
      "Anti-aging at the cellular level",
    ],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    featured: true,
  },
  {
    slug: "nad-longevity",
    name: "NAD+ Longevity Infusion",
    category: "IV & Wellness",
    tagline: "Reverse your biological clock.",
    description:
      "NAD+ (Nicotinamide Adenine Dinucleotide) is the molecule at the center of cellular energy and longevity. Our slow-drip NAD+ infusion replenishes depleted levels, supporting mitochondrial function, DNA repair, and cognitive clarity.",
    price: "From $650",
    duration: "2-4 hours",
    benefits: [
      "Improved cellular energy and metabolism",
      "Enhanced cognitive clarity and focus",
      "DNA repair activation",
      "Reduces biological markers of aging",
      "Supports mental wellness and clarity",
    ],
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80",
  },
  {
    slug: "myers-cocktail",
    name: "Myers Cocktail",
    category: "IV & Wellness",
    tagline: "The original wellness infusion.",
    description:
      "The gold standard of IV therapy. Our enhanced Myers Cocktail delivers magnesium, B vitamins, vitamin C, and calcium directly to cells — addressing deficiencies, boosting immunity, and restoring energy at the foundational level.",
    price: "From $280",
    duration: "30-45 min",
    benefits: [
      "Immediate energy and vitality boost",
      "Immune system strengthening",
      "Relief from migraines and fatigue",
      "Reduces symptoms of fibromyalgia",
      "Replenishes essential micronutrients",
    ],
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80",
  },
];

export const featuredTreatments = treatments.filter((t) => t.featured);

export const treatmentsByCategory = treatments.reduce(
  (acc, t) => {
    if (!acc[t.category]) acc[t.category] = [];
    acc[t.category].push(t);
    return acc;
  },
  {} as Record<string, Treatment[]>
);

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
