"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { staggerContainer, fadeUp } from "@/lib/animations";

export default function HeroText() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6"
    >
      <motion.p
        variants={fadeUp}
        className="text-xs tracking-[0.5em] uppercase mb-8"
        style={{ color: "#C9A84C" }}
      >
        Miami &bull; Brickell &bull; Est. 2019
      </motion.p>

      <motion.h1
        variants={fadeUp}
        className="font-light leading-none mb-6"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(4rem, 10vw, 8rem)",
          background: "linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        The Future
        <br />
        <em>of You</em>
      </motion.h1>

      <motion.div
        variants={fadeUp}
        className="w-16 h-px mb-8"
        style={{ backgroundColor: "rgba(201,168,76,0.5)" }}
      />

      <motion.p
        variants={fadeUp}
        className="text-base md:text-lg font-light leading-relaxed max-w-xl mb-12"
        style={{ color: "#E8D5A3", opacity: 0.8 }}
      >
        Ultra-luxury aesthetic medicine powered by AI.
        <br />
        Miami&apos;s most advanced skin clinic.
      </motion.p>

      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/contact"
          className="px-10 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
          style={{
            backgroundColor: "#C9A84C",
            color: "#0A0A0A",
            borderRadius: "2px",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.backgroundColor = "#E8D5A3")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.backgroundColor = "#C9A84C")
          }
        >
          Begin Your Journey
        </Link>
        <a
          href="#skin-analysis"
          className="px-10 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
          style={{
            border: "1px solid rgba(201,168,76,0.5)",
            color: "#C9A84C",
            borderRadius: "2px",
          }}
          onMouseEnter={(e) => {
            const el = e.target as HTMLElement;
            el.style.backgroundColor = "rgba(201,168,76,0.08)";
            el.style.borderColor = "rgba(201,168,76,0.8)";
          }}
          onMouseLeave={(e) => {
            const el = e.target as HTMLElement;
            el.style.backgroundColor = "transparent";
            el.style.borderColor = "rgba(201,168,76,0.5)";
          }}
        >
          AI Skin Analysis
        </a>
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ color: "rgba(201,168,76,0.5)" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
