import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0A0A0A", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex flex-col mb-4">
              <span
                className="text-3xl tracking-[0.15em] font-light"
                style={{ fontFamily: "var(--font-cormorant)", color: "#C9A84C" }}
              >
                LUMINA
              </span>
              <span className="text-[9px] tracking-[0.4em] font-medium uppercase" style={{ color: "#6B6B6B" }}>
                Aesthetics
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "#6B6B6B" }}>
              Ultra-luxury aesthetic medicine powered by AI. Miami&apos;s most advanced skin clinic.
            </p>
            <p className="text-xs mt-6" style={{ color: "#6B6B6B" }}>
              1000 Brickell Ave, Suite 2400<br />
              Miami, FL 33131<br />
              <a href="tel:+13055550100" className="hover:text-[#C9A84C] transition-colors">(305) 555-0100</a><br />
              <a href="mailto:hello@luminaaesthetics.com" className="hover:text-[#C9A84C] transition-colors">
                hello@luminaaesthetics.com
              </a>
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6" style={{ color: "#C9A84C" }}>
              Treatments
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "#6B6B6B" }}>
              {["Injectables", "Laser & Energy", "Skin Rejuvenation", "IV & Wellness"].map((cat) => (
                <li key={cat}>
                  <Link href="/treatments" className="hover:text-[#C9A84C] transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6" style={{ color: "#C9A84C" }}>
              Navigate
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "#6B6B6B" }}>
              {[
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Book a Consultation" },
                { href: "/#skin-analysis", label: "AI Skin Analysis" },
                { href: "/contact", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-[#C9A84C] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-10" style={{ backgroundColor: "rgba(201,168,76,0.15)" }} />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs" style={{ color: "#6B6B6B" }}>
          <p>&copy; {new Date().getFullYear()} Lumina Aesthetics. All rights reserved.</p>
          <div className="flex flex-col items-center md:items-end gap-1">
            <a
              href="https://nuvion-solutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C9A84C] transition-colors tracking-wide"
            >
              Powered by Nuvion Solutions AI
            </a>
            <p style={{ color: "#3A3A3A" }}>This is a demo site built for portfolio purposes</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
