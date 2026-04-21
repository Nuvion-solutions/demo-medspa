"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, MapPin, Phone, Mail, Clock } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/animations";

const inputStyle = {
  backgroundColor: "#1A1A1A",
  border: "1px solid rgba(201,168,76,0.2)",
  color: "#F8F8F8",
  borderRadius: "2px",
  padding: "12px 16px",
  fontSize: "14px",
  width: "100%",
  outline: "none",
};

const info = [
  { icon: MapPin, label: "Address", value: "1000 Brickell Ave, Suite 2400\nMiami, FL 33131" },
  { icon: Phone, label: "Phone", value: "(305) 555-0100" },
  { icon: Mail, label: "Email", value: "hello@luminaaesthetics.com" },
  { icon: Clock, label: "Hours", value: "Mon – Fri: 9AM – 7PM\nSat: 10AM – 5PM\nSun: By Appointment" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div style={{ backgroundColor: "#0A0A0A", minHeight: "100vh", paddingTop: "5rem" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            Contact
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-light"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "#F8F8F8",
            }}
          >
            Begin Your Journey
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-md mx-auto mt-6 text-sm leading-relaxed" style={{ color: "#6B6B6B" }}>
            Complimentary consultations for all new clients. Our team will respond within 2 hours during business hours.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4">
                <div
                  className="w-10 h-10 shrink-0 flex items-center justify-center"
                  style={{
                    backgroundColor: "rgba(201,168,76,0.1)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "2px",
                  }}
                >
                  <Icon size={16} style={{ color: "#C9A84C" }} />
                </div>
                <div>
                  <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: "#6B6B6B" }}>
                    {label}
                  </p>
                  <p className="text-sm whitespace-pre-line" style={{ color: "#F8F8F8" }}>
                    {value}
                  </p>
                </div>
              </div>
            ))}

            <div
              className="p-6 mt-4"
              style={{
                backgroundColor: "rgba(201,168,76,0.06)",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "4px",
              }}
            >
              <p className="text-xs tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                New Client Offer
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                All new Lumina clients receive a complimentary 30-minute consultation with one of our board-certified practitioners — no commitment required.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                  style={{
                    backgroundColor: "#111111",
                    border: "1px solid rgba(201,168,76,0.3)",
                    borderRadius: "4px",
                  }}
                >
                  <CheckCircle size={40} className="mx-auto mb-6" style={{ color: "#C9A84C" }} />
                  <h2
                    className="text-2xl font-light mb-4"
                    style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
                  >
                    Message Received
                  </h2>
                  <p className="text-sm max-w-sm mx-auto" style={{ color: "#6B6B6B" }}>
                    Thank you for reaching out. A member of our concierge team will contact you within 2 hours to confirm your consultation.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  style={{
                    backgroundColor: "#111111",
                    border: "1px solid rgba(201,168,76,0.2)",
                    borderRadius: "4px",
                    padding: "2.5rem",
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                        Full Name *
                      </label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" style={inputStyle} />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                        Email *
                      </label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" style={inputStyle} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                        Phone
                      </label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(305) 000-0000" style={inputStyle} />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                        Area of Interest
                      </label>
                      <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} style={{ ...inputStyle, appearance: "none" }}>
                        <option value="" style={{ backgroundColor: "#1A1A1A" }}>Select a category</option>
                        <option style={{ backgroundColor: "#1A1A1A" }}>Injectables</option>
                        <option style={{ backgroundColor: "#1A1A1A" }}>Laser & Energy</option>
                        <option style={{ backgroundColor: "#1A1A1A" }}>Skin Rejuvenation</option>
                        <option style={{ backgroundColor: "#1A1A1A" }}>IV & Wellness</option>
                        <option style={{ backgroundColor: "#1A1A1A" }}>Not Sure — Need Guidance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your goals..."
                      style={{ ...inputStyle, resize: "none" }}
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                    style={{ backgroundColor: "#C9A84C", color: "#0A0A0A", borderRadius: "2px" }}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </motion.button>

                  <p className="text-xs text-center" style={{ color: "#3A3A3A" }}>
                    We respond within 2 hours during business hours. No spam, ever.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
