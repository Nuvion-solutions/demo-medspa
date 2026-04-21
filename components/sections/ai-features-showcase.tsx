"use client";

import { motion } from "framer-motion";
import { Scan, MessageSquare, Calendar, Sparkles } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const features = [
  {
    icon: Scan,
    title: "AI Skin Analysis",
    description:
      "Upload a photo and receive a comprehensive skin assessment with personalized treatment recommendations — powered by advanced AI.",
    cta: "Try It Now",
    href: "#skin-analysis",
  },
  {
    icon: MessageSquare,
    title: "AI Consultation",
    description:
      "Answer five intelligent questions and let our AI concierge craft a bespoke treatment plan tailored exactly to your goals.",
    cta: "Start Quiz",
    href: "#consultation",
  },
  {
    icon: Calendar,
    title: "Smart Booking",
    description:
      "AI-powered scheduling that selects your ideal treatment time and generates a personalized confirmation experience.",
    cta: "Book Now",
    href: "#booking",
  },
  {
    icon: Sparkles,
    title: "Personalized Plans",
    description:
      "Receive a multi-session treatment roadmap designed around your lifestyle, budget, and aesthetic goals.",
    cta: "See Example",
    href: "#consultation",
  },
];

export default function AIFeaturesShowcase() {
  return (
    <section className="py-32 px-6" style={{ backgroundColor: "#111111" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            AI-Powered Experience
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
            Intelligence Meets Aesthetics
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-xl mx-auto mt-6 text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
            Lumina is the first Miami med spa to integrate clinical AI into every step of your journey — from first consultation to final result.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{ scale: 1.02, borderColor: "rgba(201,168,76,0.5)" }}
                transition={{ duration: 0.3 }}
                className="p-8 flex flex-col"
                style={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-6"
                  style={{
                    backgroundColor: "rgba(201,168,76,0.1)",
                    borderRadius: "2px",
                  }}
                >
                  <Icon size={18} style={{ color: "#C9A84C" }} />
                </div>
                <h3
                  className="text-xl font-light mb-3"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                >
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "#6B6B6B" }}>
                  {feature.description}
                </p>
                <a
                  href={feature.href}
                  className="text-xs tracking-widest uppercase font-medium transition-colors duration-300"
                  style={{ color: "#C9A84C" }}
                >
                  {feature.cta} &rarr;
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
