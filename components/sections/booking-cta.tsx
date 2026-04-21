"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

export default function BookingCTA() {
  return (
    <section
      className="py-40 px-6 relative overflow-hidden"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: "#C9A84C" }}>
            Begin Your Journey
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-light mb-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "#F8F8F8",
            }}
          >
            Your Transformation
            <br />
            <em style={{ color: "#C9A84C" }}>Begins Today</em>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="w-16 h-px mx-auto mb-8"
            style={{ backgroundColor: "rgba(201,168,76,0.4)" }}
          />
          <motion.p variants={fadeUp} className="text-sm leading-relaxed mb-12" style={{ color: "#6B6B6B" }}>
            Book your complimentary AI consultation and let our experts craft
            a personalized aesthetic journey tailored exclusively for you.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-12 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
              style={{
                backgroundColor: "#C9A84C",
                color: "#0A0A0A",
                borderRadius: "2px",
              }}
            >
              Reserve Your Consultation
            </Link>
            <a
              href="#skin-analysis"
              className="px-12 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
              style={{
                border: "1px solid rgba(201,168,76,0.4)",
                color: "#C9A84C",
                borderRadius: "2px",
              }}
            >
              Try AI Skin Analysis
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="text-xs mt-8" style={{ color: "#3A3A3A" }}>
            Complimentary consultations for all new clients &bull; No obligation
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
