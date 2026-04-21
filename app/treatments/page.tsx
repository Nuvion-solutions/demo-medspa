import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { treatmentsByCategory } from "@/lib/treatments";

export const metadata: Metadata = {
  title: "Treatments | Lumina Aesthetics",
  description:
    "Explore our full menu of ultra-luxury aesthetic treatments — injectables, laser resurfacing, skin rejuvenation, and IV wellness infusions.",
};

const categoryOrder = ["Injectables", "Laser & Energy", "Skin Rejuvenation", "IV & Wellness"];

export default function TreatmentsPage() {
  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "5rem" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            Full Menu
          </p>
          <h1
            className="font-light"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "#F8F8F8",
            }}
          >
            Our Treatments
          </h1>
          <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: "rgba(201,168,76,0.4)" }} />
        </div>

        {categoryOrder.map((category) => {
          const items = treatmentsByCategory[category] ?? [];
          if (!items.length) return null;
          return (
            <div key={category} className="mb-20">
              <div className="flex items-center gap-6 mb-10">
                <h2
                  className="text-2xl font-light shrink-0"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#C9A84C" }}
                >
                  {category}
                </h2>
                <div className="flex-1 h-px" style={{ backgroundColor: "rgba(201,168,76,0.15)" }} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {items.map((treatment) => (
                  <Link key={treatment.slug} href={`/treatments/${treatment.slug}`}>
                    <div
                      className="group overflow-hidden h-full transition-all duration-300"
                      style={{
                        backgroundColor: "#111111",
                        border: "1px solid rgba(201,168,76,0.2)",
                        borderRadius: "4px",
                      }}
                    >
                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={treatment.image}
                          alt={treatment.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 25vw"
                        />
                        <div
                          className="absolute inset-0"
                          style={{ background: "linear-gradient(to top, rgba(10,10,10,0.7) 0%, transparent 60%)" }}
                        />
                      </div>
                      <div className="p-5">
                        <h3
                          className="text-lg font-light mb-1 leading-snug"
                          style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                        >
                          {treatment.name}
                        </h3>
                        <p className="text-xs mb-4" style={{ color: "#6B6B6B" }}>
                          {treatment.duration}
                        </p>
                        <p className="text-sm font-medium" style={{ color: "#C9A84C" }}>
                          {treatment.price}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
