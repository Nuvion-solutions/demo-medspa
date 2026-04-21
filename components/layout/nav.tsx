"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/treatments", label: "Treatments" },
  { href: "/about", label: "About" },
  { href: "/#skin-analysis", label: "AI Skin Analysis" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > lastY && y > 80);
      setLastY(y);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
          transition: "background-color 0.4s ease, border-color 0.4s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col leading-none">
            <span
              className="text-2xl tracking-[0.15em] font-light"
              style={{ fontFamily: "var(--font-cormorant)", color: "#C9A84C" }}
            >
              LUMINA
            </span>
            <span
              className="text-[9px] tracking-[0.4em] font-medium uppercase"
              style={{ color: "#6B6B6B" }}
            >
              Aesthetics
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-widest uppercase font-light transition-colors duration-300"
                style={{ color: "#6B6B6B" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#C9A84C")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#6B6B6B")
                }
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-300"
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
              Book Now
            </Link>
          </nav>

          <button
            className="md:hidden"
            style={{ color: "#C9A84C" }}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ backgroundColor: "#0A0A0A" }}
          >
            <div className="flex items-center justify-between px-6 h-20" style={{ borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
              <span
                className="text-2xl tracking-[0.15em] font-light"
                style={{ fontFamily: "var(--font-cormorant)", color: "#C9A84C" }}
              >
                LUMINA
              </span>
              <button style={{ color: "#C9A84C" }} onClick={() => setMobileOpen(false)}>
                <X size={22} />
              </button>
            </div>
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="flex flex-col items-center justify-center flex-1 gap-10"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl tracking-widest uppercase font-light"
                  style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-10 py-3 text-sm tracking-widest uppercase"
                style={{ backgroundColor: "#C9A84C", color: "#0A0A0A", borderRadius: "2px" }}
              >
                Book Now
              </Link>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
