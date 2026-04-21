"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Calendar } from "lucide-react";
import { treatments } from "@/lib/treatments";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

const timeSlots = [
  { label: "9:00 AM", period: "morning" },
  { label: "10:30 AM", period: "morning" },
  { label: "12:00 PM", period: "afternoon" },
  { label: "1:30 PM", period: "afternoon" },
  { label: "3:00 PM", period: "afternoon" },
  { label: "4:30 PM", period: "afternoon" },
  { label: "6:00 PM", period: "evening" },
];

const MOCK_CONFIRMATIONS = [
  "We are thrilled to welcome you to Lumina, {name}. Your {treatment} appointment is confirmed for {date} at {time}. Our team is already preparing your personalized treatment protocol. Please arrive 15 minutes early to complete your client profile — complimentary champagne will be waiting.",
  "Welcome to the Lumina family, {name}. You have made an exceptional choice booking {treatment}. We have reserved {date} at {time} exclusively for you. Expect a brief pre-treatment consultation with Dr. Reyes to ensure every detail of your experience is perfectly tailored.",
  "{name}, your journey to the future of you begins on {date} at {time}. Your {treatment} session has been confirmed. Our concierge team will reach out 24 hours prior with personalized preparation instructions to maximize your results.",
];

type FormData = {
  treatment: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
};

export default function BookingWidget() {
  const [form, setForm] = useState<FormData>({
    treatment: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.treatment || !form.date || !form.time || !form.name || !form.email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    const template = MOCK_CONFIRMATIONS[Math.floor(Math.random() * MOCK_CONFIRMATIONS.length)];
    const treatmentName = treatments.find((t) => t.slug === form.treatment)?.name ?? form.treatment;
    setConfirmation(
      template
        .replace("{name}", form.name.split(" ")[0])
        .replace("{treatment}", treatmentName)
        .replace("{date}", new Date(form.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }))
        .replace("{time}", form.time)
    );
    setLoading(false);
  };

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

  return (
    <section id="booking" className="py-32 px-6" style={{ backgroundColor: "#111111" }}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <motion.p variants={fadeUp} className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: "#C9A84C" }}>
            Smart Booking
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
            Reserve Your Experience
          </motion.h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {confirmation ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-12"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "4px",
              }}
            >
              <CheckCircle size={40} className="mx-auto mb-6" style={{ color: "#C9A84C" }} />
              <p
                className="text-2xl font-light mb-6"
                style={{ fontFamily: "var(--font-cormorant)", color: "#F8F8F8" }}
              >
                Booking Confirmed
              </p>
              <p className="text-sm leading-relaxed mb-8 italic" style={{ color: "#E8D5A3", opacity: 0.8 }}>
                {confirmation}
              </p>
              <button
                onClick={() => {
                  setConfirmation(null);
                  setForm({ treatment: "", date: "", time: "", name: "", email: "", phone: "" });
                }}
                className="px-8 py-3 text-xs tracking-widest uppercase"
                style={{ border: "1px solid rgba(201,168,76,0.3)", color: "#C9A84C", borderRadius: "2px" }}
              >
                Book Another
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="space-y-6"
              style={{
                backgroundColor: "#111111",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "4px",
                padding: "2.5rem",
              }}
            >
              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                  Treatment
                </label>
                <select
                  value={form.treatment}
                  onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                  style={{ ...inputStyle, appearance: "none" }}
                  required
                >
                  <option value="" disabled style={{ backgroundColor: "#1A1A1A" }}>Select a treatment</option>
                  {treatments.map((t) => (
                    <option key={t.slug} value={t.slug} style={{ backgroundColor: "#1A1A1A" }}>
                      {t.name} — {t.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                  Preferred Date
                </label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#6B6B6B" }} />
                  <input
                    type="date"
                    value={form.date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    style={{ ...inputStyle, paddingLeft: "2.5rem", colorScheme: "dark" }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>
                  Preferred Time
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => setForm({ ...form, time: slot.label })}
                      className="py-2.5 text-xs transition-all duration-200"
                      style={{
                        border: `1px solid ${form.time === slot.label ? "#C9A84C" : "rgba(201,168,76,0.2)"}`,
                        backgroundColor: form.time === slot.label ? "rgba(201,168,76,0.12)" : "transparent",
                        color: form.time === slot.label ? "#C9A84C" : "#6B6B6B",
                        borderRadius: "2px",
                      }}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    style={{ ...inputStyle }}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={{ ...inputStyle }}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-widest uppercase mb-2" style={{ color: "#C9A84C" }}>
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(305) 000-0000"
                  style={{ ...inputStyle }}
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={loading}
                className="w-full py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#0A0A0A",
                  borderRadius: "2px",
                }}
              >
                {loading ? "Confirming Your Booking..." : "Confirm Booking"}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
