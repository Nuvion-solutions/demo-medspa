import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Clock, DollarSign } from "lucide-react";
import { getTreatmentBySlug, treatments } from "@/lib/treatments";

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return {};
  return {
    title: `${treatment.name} | Lumina Aesthetics Miami`,
    description: treatment.description,
  };
}

export default async function TreatmentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const related = treatments
    .filter((t) => t.category === treatment.category && t.slug !== treatment.slug)
    .slice(0, 3);

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "5rem" }}>
      <div className="relative h-[55vh] overflow-hidden">
        <Image
          src={treatment.image}
          alt={treatment.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.85) 100%)",
          }}
        />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
            <span
              className="inline-block text-[9px] tracking-widest uppercase px-3 py-1 mb-4"
              style={{
                backgroundColor: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.3)",
                color: "#C9A84C",
                borderRadius: "2px",
              }}
            >
              {treatment.category}
            </span>
            <h1
              className="font-light leading-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                background: "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {treatment.name}
            </h1>
            <p className="mt-3 text-sm" style={{ color: "#E8D5A3", opacity: 0.8 }}>
              {treatment.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <p className="text-sm leading-relaxed" style={{ color: "#E8D5A3", opacity: 0.75, lineHeight: "1.9" }}>
                {treatment.description}
              </p>
            </div>

            <div>
              <h2
                className="text-2xl font-light mb-8"
                style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
              >
                Treatment Benefits
              </h2>
              <ul className="space-y-4">
                {treatment.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }} />
                    <span className="text-sm" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="p-8"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(201,168,76,0.15)",
                borderRadius: "4px",
              }}
            >
              <h2
                className="text-2xl font-light mb-6"
                style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
              >
                What to Expect
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
                Your experience begins with a thorough consultation with one of our board-certified
                practitioners. We will review your medical history, discuss your aesthetic goals, and
                create a personalized treatment plan. The procedure itself is performed in our private,
                clinical-grade treatment suites. Post-treatment, you will receive a customized aftercare
                protocol and direct access to your provider for any questions.
              </p>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div
              className="sticky top-28 p-8 space-y-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(201,168,76,0.25)",
                borderRadius: "4px",
              }}
            >
              <div>
                <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: "#6B6B6B" }}>
                  Investment
                </p>
                <div className="flex items-center gap-2">
                  <DollarSign size={14} style={{ color: "#C9A84C" }} />
                  <span
                    className="text-2xl font-light"
                    style={{ fontFamily: "var(--font-cormorant)", color: "#C9A84C" }}
                  >
                    {treatment.price}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: "#6B6B6B" }}>
                  Duration
                </p>
                <div className="flex items-center gap-2">
                  <Clock size={14} style={{ color: "#C9A84C" }} />
                  <span className="text-sm" style={{ color: "#F8F8F8" }}>
                    {treatment.duration}
                  </span>
                </div>
              </div>

              <div className="h-px" style={{ backgroundColor: "rgba(201,168,76,0.15)" }} />

              <Link
                href="/contact"
                className="block w-full text-center py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#0A0A0A",
                  borderRadius: "2px",
                }}
              >
                Book This Treatment
              </Link>
              <Link
                href="#consultation"
                className="block w-full text-center py-3 text-xs tracking-widest uppercase transition-all duration-300"
                style={{
                  border: "1px solid rgba(201,168,76,0.3)",
                  color: "#C9A84C",
                  borderRadius: "2px",
                }}
              >
                Free AI Consultation
              </Link>

              <p className="text-xs text-center" style={{ color: "#3A3A3A" }}>
                Complimentary consultations for all new clients
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <h2
              className="text-2xl font-light mb-10"
              style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
            >
              Related Treatments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((t) => (
                <Link key={t.slug} href={`/treatments/${t.slug}`}>
                  <div
                    className="group overflow-hidden transition-all duration-300"
                    style={{
                      backgroundColor: "#111111",
                      border: "1px solid rgba(201,168,76,0.2)",
                      borderRadius: "4px",
                    }}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="33vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3
                        className="text-lg font-light mb-1"
                        style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                      >
                        {t.name}
                      </h3>
                      <p className="text-sm" style={{ color: "#C9A84C" }}>
                        {t.price}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
