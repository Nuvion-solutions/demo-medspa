import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Lumina Aesthetics Miami",
  description:
    "Meet the team behind Miami's most advanced aesthetic medicine clinic. Board-certified practitioners, AI-powered treatments, and an unwavering commitment to luxury.",
};

const team = [
  {
    name: "Dr. Isabella Reyes, MD",
    title: "Medical Director & Founder",
    bio: "Double board-certified in Dermatology and Aesthetic Medicine, Dr. Reyes trained at Johns Hopkins and completed a fellowship in aesthetic surgery in Milan. She founded Lumina in 2019 with a singular vision: to bring clinical precision and genuine artistry together under one roof.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=80",
  },
  {
    name: "Dr. Marcus Chen, MD",
    title: "Chief of Laser Medicine",
    bio: "A pioneer in energy-based devices, Dr. Chen has performed over 8,000 laser treatments and contributed to clinical research on Halo and BBL technologies. His approach is data-driven, patient-first.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=80",
  },
  {
    name: "Camille Fontaine, NP-C",
    title: "Lead Injector & Aesthetic Nurse",
    bio: "With 12 years specializing in facial anatomy and injectables, Camille is widely regarded as one of Miami's most sought-after injectors. Her signature style: refined results that clients swear look completely natural.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&q=80",
  },
];

const stats = [
  { value: "4,800+", label: "Treatments Performed" },
  { value: "98%", label: "Client Satisfaction Rate" },
  { value: "5", label: "Years in Miami" },
  { value: "12", label: "Board-Certified Providers" },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "5rem" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div>
            <p className="text-xs tracking-[0.4em] uppercase mb-6" style={{ color: "#C9A84C" }}>
              Our Story
            </p>
            <h1
              className="font-light leading-tight mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "#F8F8F8",
              }}
            >
              Where Science
              <br />
              <em style={{ color: "#C9A84C" }}>Becomes Art</em>
            </h1>
            <div className="space-y-5 text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
              <p>
                Lumina Aesthetics was born from a conviction that aesthetic medicine had settled — settled for
                generic protocols, rushed consultations, and results that looked like everyone else. We
                refused to accept that.
              </p>
              <p>
                Founded in 2019 by Dr. Isabella Reyes in Miami's Brickell neighborhood, Lumina set out to
                build the clinic she always wished existed: one where clinical excellence and genuine artistry
                are inseparable, where every client is treated as a singular individual, and where technology
                — including AI — is used not to replace human judgment but to amplify it.
              </p>
              <p>
                Today, Lumina is recognized as Miami's most advanced aesthetic clinic. We were the first in
                South Florida to integrate AI-powered skin analysis and consultation into our client experience.
                But the technology is only as good as the team behind it.
              </p>
            </div>
          </div>
          <div className="relative h-[500px] lg:h-[600px]">
            <Image
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
              alt="Lumina Aesthetics clinic"
              fill
              className="object-cover"
              style={{ borderRadius: "4px", border: "1px solid rgba(201,168,76,0.15)" }}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32 p-12"
          style={{
            backgroundColor: "#111111",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: "4px",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-light mb-2"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "3rem",
                  color: "#C9A84C",
                  lineHeight: 1,
                }}
              >
                {stat.value}
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: "#6B6B6B" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mb-24">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
              Our Practitioners
            </p>
            <h2
              className="font-light"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "#F8F8F8",
              }}
            >
              The Hands Behind Your Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                style={{
                  backgroundColor: "#111111",
                  border: "1px solid rgba(201,168,76,0.2)",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                <div className="relative h-72">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="text-xl font-light mb-1"
                    style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-[10px] tracking-widest uppercase mb-4" style={{ color: "#C9A84C" }}>
                    {member.title}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="text-center py-20 px-8"
          style={{
            background: "radial-gradient(ellipse at center, rgba(201,168,76,0.08) 0%, transparent 70%)",
            border: "1px solid rgba(201,168,76,0.15)",
            borderRadius: "4px",
          }}
        >
          <h2
            className="font-light mb-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#F8F8F8",
            }}
          >
            Ready to Begin?
          </h2>
          <p className="text-sm mb-10 max-w-md mx-auto" style={{ color: "#6B6B6B" }}>
            Complimentary consultations for all new clients. Meet our team and discover what Lumina can do for you.
          </p>
          <Link
            href="/contact"
            className="inline-block px-12 py-4 text-xs tracking-widest uppercase font-medium"
            style={{ backgroundColor: "#C9A84C", color: "#0A0A0A", borderRadius: "2px" }}
          >
            Book Your Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
