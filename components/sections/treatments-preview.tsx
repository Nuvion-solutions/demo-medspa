"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";
import { featuredTreatments } from "@/lib/treatments";

export default function TreatmentsPreview() {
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
            Our Treatments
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
            Precision Meets Artistry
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredTreatments.slice(0, 6).map((treatment) => (
            <motion.div key={treatment.slug} variants={fadeUp}>
              <Link href={`/treatments/${treatment.slug}`}>
                <motion.div
                  whileHover={{ scale: 1.02, borderColor: "rgba(201,168,76,0.5)" }}
                  transition={{ duration: 0.3 }}
                  className="group overflow-hidden"
                  style={{
                    backgroundColor: "#111111",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "4px",
                  }}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={treatment.image}
                      alt={treatment.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 60%)" }}
                    />
                    <span
                      className="absolute top-4 left-4 text-[9px] tracking-widest uppercase px-3 py-1"
                      style={{
                        backgroundColor: "rgba(201,168,76,0.15)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        color: "#C9A84C",
                        borderRadius: "2px",
                      }}
                    >
                      {treatment.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3
                      className="text-xl font-light mb-2"
                      style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                    >
                      {treatment.name}
                    </h3>
                    <p className="text-xs mb-4" style={{ color: "#6B6B6B" }}>
                      {treatment.tagline}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: "#C9A84C" }}>
                        {treatment.price}
                      </span>
                      <span className="text-[10px] tracking-widest uppercase" style={{ color: "#6B6B6B" }}>
                        View &rarr;
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mt-16"
        >
          <Link
            href="/treatments"
            className="inline-block px-10 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300"
            style={{
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#C9A84C",
              borderRadius: "2px",
            }}
          >
            View All Treatments
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
