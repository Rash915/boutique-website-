import { useState } from "react";
import { motion } from "motion/react";
import { Upload, Send, Sparkles } from "lucide-react";

const OCCASIONS = ["Wedding", "Engagement", "Reception", "Birthday", "Festival", "Anniversary", "Office", "Other"];

export function CustomOrder() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", occasion: "", requirement: "", file: null as File | null,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="custom" className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1A0A2E 0%, #2D1052 50%, #1A0A2E 100%)" }}
    >
      {/* Decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #D4AF37, transparent)", filter: "blur(60px)", transform: "translate(-30%, -30%)" }}
      />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #B26AD9, transparent)", filter: "blur(60px)", transform: "translate(30%, 30%)" }}
      />

      <div className="max-w-[1100px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-5 py-2 rounded-full border border-[#D4AF37]/30"
            style={{ background: "rgba(212,175,55,0.08)" }}
          >
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
              Bespoke Creations
            </span>
          </div>
          <h2 className="text-white mb-3" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Request a{" "}
            <span style={{ background: "linear-gradient(135deg, #D4AF37, #F0D060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Custom Design
            </span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
            Tell us your vision and our artisans will craft a piece that is uniquely and beautifully yours.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          className="rounded-3xl p-8 md:p-12"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {submitted ? (
            <motion.div
              className="text-center py-16"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4">
                <Sparkles size={32} className="text-[#D4AF37]" />
              </div>
              <h3 className="text-white mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem" }}>
                Request Received!
              </h3>
              <p className="text-white/50" style={{ fontFamily: "'Jost', sans-serif" }}>
                Our team will reach out to you within 24 hours to discuss your custom design.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your beautiful name"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-white/20 text-white"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    fontFamily: "'Jost', sans-serif",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(212,175,55,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-white/20 text-white"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", fontFamily: "'Jost', sans-serif" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(212,175,55,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Email Address *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-white/20 text-white"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", fontFamily: "'Jost', sans-serif" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(212,175,55,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                />
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Occasion *</label>
                <select
                  required
                  value={form.occasion}
                  onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 text-white"
                  style={{ background: "#2D1052", border: "1px solid rgba(255,255,255,0.12)", fontFamily: "'Jost', sans-serif" }}
                >
                  <option value="">Select your occasion</option>
                  {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              {/* Requirement */}
              <div className="md:col-span-2">
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Design Requirement *</label>
                <textarea
                  required
                  rows={4}
                  value={form.requirement}
                  onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                  placeholder="Describe your dream outfit — colors, style, embroidery preferences, measurements, special requests..."
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all duration-300 placeholder:text-white/20 text-white resize-none"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", fontFamily: "'Jost', sans-serif" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(212,175,55,0.5)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.12)"}
                />
              </div>

              {/* File upload */}
              <div className="md:col-span-2">
                <label className="block text-white/70 text-sm mb-2" style={{ fontFamily: "'Jost', sans-serif" }}>Upload Reference Image (optional)</label>
                <label
                  className="flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer transition-all duration-300 hover:border-[#D4AF37]/50"
                  style={{ background: "rgba(255,255,255,0.05)", border: "2px dashed rgba(255,255,255,0.15)" }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Upload size={18} className="text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm" style={{ fontFamily: "'Jost', sans-serif" }}>
                      {form.file ? form.file.name : "Click to upload your inspiration image"}
                    </p>
                    <p className="text-white/30 text-xs" style={{ fontFamily: "'Jost', sans-serif" }}>PNG, JPG, WEBP up to 10MB</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => setForm({ ...form, file: e.target.files?.[0] ?? null })}
                  />
                </label>
              </div>

              {/* Submit */}
              <div className="md:col-span-2 text-center">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 px-12 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:gap-4"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #B8860B)",
                    color: "#1A0A2E",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 700,
                    boxShadow: "0 8px 32px rgba(212,175,55,0.4)",
                  }}
                >
                  <Send size={16} />
                  Request Custom Design
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
