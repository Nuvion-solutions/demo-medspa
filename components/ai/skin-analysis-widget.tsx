"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Scan, CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const concerns = [
  "Fine Lines",
  "Hyperpigmentation",
  "Acne / Scarring",
  "Skin Laxity",
  "Dullness",
  "Large Pores",
  "Redness",
];

const MOCK_RESULT = {
  skinScore: 6.8,
  skinAssessment:
    "Your skin presents early signs of photoaging with some textural irregularities and mild hyperpigmentation. The underlying skin quality is good — with the right protocol, significant improvement is achievable within 3-6 months.",
  primaryConcerns: ["Sun Damage & Hyperpigmentation", "Fine Lines", "Skin Texture"],
  recommendedTreatments: [
    {
      name: "Halo Laser Resurfacing",
      reason: "Addresses photoaging, hyperpigmentation, and texture simultaneously — the ideal single treatment for your concern profile.",
      urgency: "essential" as const,
      slug: "halo-laser",
    },
    {
      name: "BBL Photofacial",
      reason: "Targets sun spots and redness at the source, complementing the Halo results with ongoing maintenance.",
      urgency: "recommended" as const,
      slug: "bbl-photofacial",
    },
    {
      name: "HydraFacial Deluxe",
      reason: "Establishes a healthy baseline and maintains results between more intensive treatments.",
      urgency: "optional" as const,
      slug: "hydrafacial-deluxe",
    },
  ],
  nextSteps:
    "We recommend scheduling a complimentary in-clinic consultation to confirm these recommendations and customize your treatment protocol. Results are highly achievable.",
};

const urgencyColors = {
  essential: "#C9A84C",
  recommended: "#E8D5A3",
  optional: "#6B6B6B",
};

const urgencyLabels = {
  essential: "Essential",
  recommended: "Recommended",
  optional: "Optional",
};

export default function SkinAnalysisWidget() {
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_RESULT | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const toggleConcern = (c: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleFile = (file: File) => {
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, []);

  const handleAnalyze = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2800));
    setResult(MOCK_RESULT);
    setLoading(false);
  };

  return (
    <section
      id="skin-analysis"
      className="py-32 px-6"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            AI Skin Analysis
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-light"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#F8F8F8",
            }}
          >
            Know Your Skin. Transform It.
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-lg mx-auto mt-6 text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
            Upload a photo, select your concerns, and receive a clinical-grade skin
            assessment with personalized treatment recommendations in seconds.
          </motion.p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-input")?.click()}
                className="relative flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
                style={{
                  border: `2px dashed ${dragOver ? "rgba(201,168,76,0.8)" : "rgba(201,168,76,0.3)"}`,
                  borderRadius: "4px",
                  padding: "3rem",
                  backgroundColor: dragOver ? "rgba(201,168,76,0.05)" : "rgba(201,168,76,0.02)",
                  minHeight: "200px",
                }}
              >
                <input
                  id="file-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
                {imagePreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={imagePreview}
                    alt="Uploaded skin photo"
                    className="max-h-48 object-contain rounded"
                  />
                ) : (
                  <>
                    <Upload size={28} style={{ color: "#C9A84C" }} className="mb-4" />
                    <p className="text-sm" style={{ color: "#F8F8F8" }}>
                      Drop your photo here or{" "}
                      <span style={{ color: "#C9A84C" }}>browse</span>
                    </p>
                    <p className="text-xs mt-2" style={{ color: "#6B6B6B" }}>
                      JPG, PNG or HEIC — no account required
                    </p>
                  </>
                )}
              </div>

              <div>
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "#C9A84C" }}>
                  Select Your Concerns
                </p>
                <div className="flex flex-wrap gap-3">
                  {concerns.map((c) => {
                    const active = selectedConcerns.includes(c);
                    return (
                      <button
                        key={c}
                        onClick={() => toggleConcern(c)}
                        className="px-4 py-2 text-xs tracking-wide transition-all duration-200"
                        style={{
                          border: `1px solid ${active ? "#C9A84C" : "rgba(201,168,76,0.2)"}`,
                          backgroundColor: active ? "rgba(201,168,76,0.12)" : "transparent",
                          color: active ? "#C9A84C" : "#6B6B6B",
                          borderRadius: "2px",
                        }}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAnalyze}
                  disabled={loading || selectedConcerns.length === 0}
                  className="flex items-center gap-3 px-12 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                  style={{
                    backgroundColor: "#C9A84C",
                    color: "#0A0A0A",
                    borderRadius: "2px",
                  }}
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                      >
                        <Scan size={16} />
                      </motion.div>
                      AI is analyzing your skin...
                    </>
                  ) : (
                    <>
                      <Scan size={16} />
                      Analyze My Skin
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div
                className="p-8 text-center"
                style={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                }}
              >
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "#6B6B6B" }}>
                  Your Skin Score
                </p>
                <motion.p
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
                  className="font-light mb-2"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "5rem",
                    color: "#C9A84C",
                    lineHeight: 1,
                  }}
                >
                  {result.skinScore}
                  <span className="text-2xl" style={{ color: "#6B6B6B" }}>/10</span>
                </motion.p>
                <p className="text-sm leading-relaxed mt-4 max-w-lg mx-auto" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                  {result.skinAssessment}
                </p>
              </div>

              <div>
                <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "#C9A84C" }}>
                  Recommended Treatments
                </p>
                <div className="space-y-4">
                  {result.recommendedTreatments.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-4 p-6"
                      style={{
                        backgroundColor: "#1A1A1A",
                        border: "1px solid rgba(201,168,76,0.15)",
                        borderRadius: "4px",
                      }}
                    >
                      <CheckCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                        style={{ color: urgencyColors[t.urgency] }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Link
                            href={`/treatments/${t.slug}`}
                            className="text-base font-light hover:underline transition-all"
                            style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                          >
                            {t.name}
                          </Link>
                          <span
                            className="text-[9px] tracking-widest uppercase px-2 py-0.5"
                            style={{
                              border: `1px solid ${urgencyColors[t.urgency]}`,
                              color: urgencyColors[t.urgency],
                              borderRadius: "2px",
                              opacity: 0.8,
                            }}
                          >
                            {urgencyLabels[t.urgency]}
                          </span>
                        </div>
                        <p className="text-sm" style={{ color: "#6B6B6B" }}>{t.reason}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div
                className="p-6"
                style={{
                  backgroundColor: "rgba(201,168,76,0.06)",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "#E8D5A3" }}>
                  {result.nextSteps}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-10 py-4 text-xs tracking-widest uppercase font-medium"
                  style={{ backgroundColor: "#C9A84C", color: "#0A0A0A", borderRadius: "2px" }}
                >
                  Book a Consultation <ArrowRight size={14} />
                </Link>
                <button
                  onClick={() => { setResult(null); setImagePreview(null); setSelectedConcerns([]); }}
                  className="px-10 py-4 text-xs tracking-widest uppercase"
                  style={{ border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C", borderRadius: "2px" }}
                >
                  Analyze Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
