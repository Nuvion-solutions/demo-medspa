"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const testimonials = [
  {
    name: "Adriana M.",
    treatment: "Morpheus8 RF Microneedling",
    text: "I have tried clinics across Miami and New York, and Lumina is in a category entirely its own. The AI skin analysis actually caught concerns my dermatologist missed. My skin is completely transformed — three months later I still get stopped on the street.",
    stars: 5,
  },
  {
    name: "Marcus T.",
    treatment: "NAD+ Longevity Infusion",
    text: "I was skeptical about the AI consultation — I expected a generic quiz. What I received was a genuinely personalized treatment plan that felt like it was built for me specifically. Six sessions in and I feel 10 years younger.",
    stars: 5,
  },
  {
    name: "Sofia R.",
    treatment: "Halo Laser Resurfacing",
    text: "The experience from the moment I walked in was unlike any spa I have visited. The AI booking experience, the personalized confirmation, the aftercare guidance — everything was flawless. My skin looks like I found the fountain of youth.",
    stars: 5,
  },
];

export default function Testimonials() {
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
            Client Stories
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
            Voices of Lumina
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{ scale: 1.01, borderColor: "rgba(201,168,76,0.4)" }}
              transition={{ duration: 0.3 }}
              className="p-8 flex flex-col"
              style={{
                backgroundColor: "#1A1A1A",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "4px",
              }}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} size={12} fill="#C9A84C" style={{ color: "#C9A84C" }} />
                ))}
              </div>
              <p className="text-sm leading-relaxed flex-1 mb-8 italic" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="text-base font-light" style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}>
                  {t.name}
                </p>
                <p className="text-[10px] tracking-widest uppercase mt-1" style={{ color: "#C9A84C" }}>
                  {t.treatment}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
