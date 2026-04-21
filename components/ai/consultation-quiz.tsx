"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import Link from "next/link";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const steps = [
  {
    question: "What is your primary aesthetic goal?",
    options: [
      "Anti-aging & wrinkle reduction",
      "Skin clarity & glow",
      "Body contouring",
      "Overall rejuvenation",
      "Special occasion prep",
    ],
  },
  {
    question: "What best describes your skin type?",
    options: ["Dry", "Oily", "Combination", "Sensitive", "Normal"],
  },
  {
    question: "What is your budget range?",
    options: [
      "Under $500",
      "$500 – $1,000",
      "$1,000 – $2,000",
      "$2,000+",
      "Open to recommendations",
    ],
  },
  {
    question: "How much downtime can you accommodate?",
    options: [
      "None — same day return",
      "1–2 days",
      "Up to a week",
      "No limit",
    ],
  },
  {
    question: "What is your timeline?",
    options: [
      "This week",
      "This month",
      "Next 3 months",
      "Just exploring",
    ],
  },
];

const MOCK_PLANS: Record<string, {
  greeting: string;
  personalizedPlan: {
    primary: { name: string; why: string; price: string; slug: string };
    complementary: { name: string; why: string; slug: string }[];
  };
  lifestyleTip: string;
  bookingCTA: string;
}> = {
  default: {
    greeting: "Welcome to your Lumina journey. Based on your profile, we have curated a plan that perfectly aligns with your goals and lifestyle.",
    personalizedPlan: {
      primary: {
        name: "Halo Laser Resurfacing",
        why: "Given your goals and skin profile, Halo delivers the most comprehensive transformation in a single session — addressing tone, texture, and glow simultaneously.",
        price: "From $1,800",
        slug: "halo-laser",
      },
      complementary: [
        {
          name: "HydraFacial Deluxe",
          why: "Ideal as a monthly maintenance treatment to prolong your results and keep skin luminous between sessions.",
          slug: "hydrafacial-deluxe",
        },
        {
          name: "Luminescence IV Drip",
          why: "Amplifies your results from the inside out — clients who add this report a dramatically accelerated glow.",
          slug: "luminescence-iv",
        },
      ],
    },
    lifestyleTip: "For maximum longevity, introduce a medical-grade SPF 50 into your daily routine and avoid direct sun exposure for 2 weeks post-treatment.",
    bookingCTA: "Your complimentary consultation is the next step — we will confirm these recommendations and customize your protocol in person.",
  },
  antiaging: {
    greeting: "Your anti-aging profile calls for a strategic, layered approach. Here is the plan your skin has been waiting for.",
    personalizedPlan: {
      primary: {
        name: "Morpheus8 RF Microneedling",
        why: "The gold standard for skin tightening and collagen regeneration. Three sessions spaced 6 weeks apart will deliver remarkable, long-lasting results for your goals.",
        price: "From $1,400",
        slug: "morpheus8",
      },
      complementary: [
        {
          name: "Botox Precision Treatment",
          why: "Relaxes dynamic wrinkles to complement the deeper remodeling work of Morpheus8 — a perfect pairing.",
          slug: "botox-precision",
        },
        {
          name: "NAD+ Longevity Infusion",
          why: "Supports cellular renewal from within, accelerating the healing and collagen-building process.",
          slug: "nad-longevity",
        },
      ],
    },
    lifestyleTip: "Retinol and peptide-rich serums will significantly extend the life of your results — ask our team for medical-grade recommendations at your consultation.",
    bookingCTA: "Begin your anti-aging protocol today. Complimentary consultations are available this week.",
  },
};

export default function ConsultationQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<typeof MOCK_PLANS["default"] | null>(null);

  const selectAnswer = async (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);

    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 2200));
      const key = newAnswers[0].toLowerCase().includes("anti") ? "antiaging" : "default";
      setPlan(MOCK_PLANS[key]);
      setLoading(false);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setPlan(null);
    setLoading(false);
  };

  return (
    <section id="consultation" className="py-32 px-6" style={{ backgroundColor: "#0A0A0A" }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            AI Consultation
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
            Discover Your Treatment
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-md mx-auto mt-6 text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
            Five questions. Your personalized Lumina plan, crafted by AI.
          </motion.p>
        </motion.div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 gap-6"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ color: "#C9A84C" }}
              >
                <Sparkles size={40} />
              </motion.div>
              <p className="text-sm tracking-wide" style={{ color: "#6B6B6B" }}>
                Crafting your personalized plan...
              </p>
            </motion.div>
          ) : plan ? (
            <motion.div
              key="plan"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div
                className="p-8"
                style={{
                  backgroundColor: "#111111",
                  border: "1px solid rgba(201,168,76,0.3)",
                  borderRadius: "4px",
                }}
              >
                <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "#C9A84C" }}>
                  Your Personalized Lumina Plan
                </p>
                <p className="text-sm leading-relaxed mb-6 italic" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                  {plan.greeting}
                </p>

                <div className="space-y-4">
                  <Link
                    href={`/treatments/${plan.personalizedPlan.primary.slug}`}
                    className="block p-6 transition-all duration-300"
                    style={{
                      backgroundColor: "rgba(201,168,76,0.08)",
                      border: "1px solid rgba(201,168,76,0.3)",
                      borderRadius: "4px",
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs tracking-widest uppercase" style={{ color: "#C9A84C" }}>
                        Primary Treatment
                      </p>
                      <span className="text-sm" style={{ color: "#C9A84C" }}>
                        {plan.personalizedPlan.primary.price}
                      </span>
                    </div>
                    <h3
                      className="text-xl font-light mb-2"
                      style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                    >
                      {plan.personalizedPlan.primary.name}
                    </h3>
                    <p className="text-sm" style={{ color: "#6B6B6B" }}>
                      {plan.personalizedPlan.primary.why}
                    </p>
                  </Link>

                  {plan.personalizedPlan.complementary.map((t, i) => (
                    <Link
                      key={i}
                      href={`/treatments/${t.slug}`}
                      className="flex gap-4 p-4 transition-all duration-300"
                      style={{
                        backgroundColor: "#1A1A1A",
                        border: "1px solid rgba(201,168,76,0.1)",
                        borderRadius: "4px",
                      }}
                    >
                      <div className="flex-1">
                        <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "#6B6B6B" }}>
                          Complementary
                        </p>
                        <p
                          className="text-base font-light mb-1"
                          style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                        >
                          {t.name}
                        </p>
                        <p className="text-xs" style={{ color: "#6B6B6B" }}>{t.why}</p>
                      </div>
                    </Link>
                  ))}
                </div>

                <div
                  className="mt-6 p-4"
                  style={{
                    backgroundColor: "rgba(201,168,76,0.04)",
                    border: "1px solid rgba(201,168,76,0.15)",
                    borderRadius: "4px",
                  }}
                >
                  <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                    Lifestyle Tip
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "#6B6B6B" }}>
                    {plan.lifestyleTip}
                  </p>
                </div>

                <p className="text-sm leading-relaxed mt-6 italic" style={{ color: "#6B6B6B" }}>
                  {plan.bookingCTA}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 px-10 py-4 text-xs tracking-widest uppercase font-medium"
                  style={{ backgroundColor: "#C9A84C", color: "#0A0A0A", borderRadius: "2px" }}
                >
                  Book My Consultation <ArrowRight size={14} />
                </Link>
                <button
                  onClick={reset}
                  className="px-10 py-4 text-xs tracking-widest uppercase"
                  style={{ border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C", borderRadius: "2px" }}
                >
                  Start Over
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
              <div
                className="p-8 md:p-12"
                style={{
                  backgroundColor: "#111111",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                }}
              >
                <div className="flex items-center gap-2 mb-8">
                  {steps.map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 h-0.5 transition-all duration-500"
                      style={{
                        backgroundColor: i <= step ? "#C9A84C" : "rgba(201,168,76,0.15)",
                      }}
                    />
                  ))}
                </div>

                <p className="text-xs tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
                  Question {step + 1} of {steps.length}
                </p>
                <h3
                  className="font-light mb-8"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "clamp(1.5rem, 3vw, 2rem)",
                    color: "#F8F8F8",
                  }}
                >
                  {steps[step].question}
                </h3>

                <div className="grid grid-cols-1 gap-3">
                  {steps[step].options.map((option) => (
                    <motion.button
                      key={option}
                      whileHover={{ x: 4, borderColor: "rgba(201,168,76,0.6)" }}
                      transition={{ duration: 0.2 }}
                      onClick={() => selectAnswer(option)}
                      className="text-left px-6 py-4 text-sm transition-all duration-200"
                      style={{
                        border: "1px solid rgba(201,168,76,0.2)",
                        color: "#F8F8F8",
                        borderRadius: "2px",
                        backgroundColor: "transparent",
                      }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>

                {step > 0 && (
                  <button
                    onClick={() => { setStep(step - 1); setAnswers(answers.slice(0, -1)); }}
                    className="flex items-center gap-2 mt-6 text-xs"
                    style={{ color: "#6B6B6B" }}
                  >
                    <ArrowLeft size={12} /> Back
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
