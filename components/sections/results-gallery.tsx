"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const results = [
  {
    treatment: "Halo Laser Resurfacing",
    label: "3 months post-treatment",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&q=80",
  },
  {
    treatment: "Morpheus8 RF Microneedling",
    label: "6 weeks post-treatment",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
  },
  {
    treatment: "Dermal Filler Sculpting",
    label: "Immediate results",
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600&q=80",
  },
  {
    treatment: "HydraFacial Deluxe",
    label: "Same-day results",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
  },
];

export default function ResultsGallery() {
  return (
    <section className="py-32 px-6" style={{ backgroundColor: "#0A0A0A" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            Client Results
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
            Transformations That Speak
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="w-16 h-px mx-auto mt-6"
            style={{ backgroundColor: "rgba(201,168,76,0.4)" }}
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {results.map((result, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden group"
              style={{
                border: "1px solid rgba(201,168,76,0.15)",
                borderRadius: "4px",
                height: "380px",
              }}
            >
              <Image
                src={result.image}
                alt={result.treatment}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 50%)",
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p
                  className="text-base font-light mb-1"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                >
                  {result.treatment}
                </p>
                <p className="text-[10px] tracking-widest uppercase" style={{ color: "#C9A84C" }}>
                  {result.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center text-xs mt-10"
          style={{ color: "#3A3A3A" }}
        >
          Individual results may vary. Images represent typical client outcomes.
        </motion.p>
      </div>
    </section>
  );
}
