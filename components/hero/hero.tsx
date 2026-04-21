"use client";

import dynamic from "next/dynamic";
import HeroText from "./hero-text";

const ThreeScene = dynamic(() => import("./three-scene"), {
  ssr: false,
  loading: () => (
    <div
      style={{ position: "absolute", inset: 0, backgroundColor: "#0A0A0A" }}
    />
  ),
});

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: "100vh", backgroundColor: "#0A0A0A" }}
    >
      <ThreeScene />
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.7) 70%)",
        }}
      />
      <div className="relative z-10">
        <HeroText />
      </div>
    </section>
  );
}
