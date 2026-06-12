import { motion } from "motion/react";

const HERO_IMG_1 = "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=600&h=820&fit=crop&auto=format";
const HERO_IMG_2 = "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=560&h=740&fit=crop&auto=format";

function Butterfly({ x, y, size, delay }: { x: string; y: string; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <svg width={size} height={size * 0.75} viewBox="0 0 60 45" fill="none">
        <ellipse cx="20" cy="18" rx="18" ry="12" fill="#D4AF37" opacity="0.7" transform="rotate(-20 20 18)" />
        <ellipse cx="40" cy="18" rx="18" ry="12" fill="#B26AD9" opacity="0.7" transform="rotate(20 40 18)" />
        <ellipse cx="22" cy="30" rx="10" ry="7" fill="#D4AF37" opacity="0.5" transform="rotate(-30 22 30)" />
        <ellipse cx="38" cy="30" rx="10" ry="7" fill="#B26AD9" opacity="0.5" transform="rotate(30 38 30)" />
        <line x1="30" y1="8" x2="30" y2="40" stroke="#1A0A2E" strokeWidth="1.5" />
      </svg>
    </motion.div>
  );
}

function Sparkle({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
      transition={{ duration: 2.5, repeat: Infinity, delay, ease: "easeInOut" }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14">
        <path d="M7 0 L7.8 5.5 L14 7 L7.8 8.5 L7 14 L6.2 8.5 L0 7 L6.2 5.5 Z" fill="#D4AF37" />
      </svg>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A0A2E] via-[#2D1052] to-[#0D0520]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(178,106,217,0.3)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(212,175,55,0.15)_0%,transparent_50%)]" />

      {/* Decorative butterflies */}
      <Butterfly x="5%" y="15%" size={40} delay={0} />
      <Butterfly x="8%" y="65%" size={28} delay={1.2} />
      <Butterfly x="15%" y="85%" size={36} delay={0.6} />
      <Butterfly x="72%" y="8%" size={32} delay={1.8} />
      <Butterfly x="88%" y="75%" size={24} delay={0.3} />

      {/* Sparkles */}
      {[
        { x: "20%", y: "25%" }, { x: "35%", y: "70%" }, { x: "60%", y: "15%" },
        { x: "75%", y: "40%" }, { x: "90%", y: "60%" }, { x: "12%", y: "45%" },
        { x: "50%", y: "80%" }, { x: "82%", y: "20%" },
      ].map((s, i) => (
        <Sparkle key={i} x={s.x} y={s.y} delay={i * 0.4} />
      ))}

      {/* Floral pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='40' cy='20' r='2'/%3E%3Ccircle cx='40' cy='60' r='2'/%3E%3Ccircle cx='20' cy='40' r='2'/%3E%3Ccircle cx='60' cy='40' r='2'/%3E%3Ccircle cx='25' cy='25' r='1.5'/%3E%3Ccircle cx='55' cy='25' r='1.5'/%3E%3Ccircle cx='25' cy='55' r='1.5'/%3E%3Ccircle cx='55' cy='55' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 w-full pt-28 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left: Text */}
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}>
                Luxury Indian Fashion
              </span>
            </motion.div>

            <motion.h1
              className="mb-6 leading-[1.15]"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Where Tradition Meets{" "}
              <span
                className="relative inline-block"
                style={{ background: "linear-gradient(135deg, #D4AF37, #F0D060, #B8860B)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
              >
                Timeless Elegance
              </span>
            </motion.h1>

            <motion.p
              className="text-white/70 mb-10 max-w-lg leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif", fontSize: "1.1rem", fontWeight: 300 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              Discover handcrafted sarees, designer lehengas, elegant kurtis, and exquisite Aari work creations tailored to celebrate every woman.
              Quickest stitch in Coimbatore.Done in an hour 
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <a
                href="#collections"
                className="group px-8 py-4 rounded-full text-sm tracking-widest uppercase relative overflow-hidden transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #D4AF37, #B8860B)",
                  color: "#1A0A2E",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 700,
                  boxShadow: "0 4px 24px rgba(212,175,55,0.4)",
                }}
              >
                Shop Collection
              </a>
              <a
                href="#custom"
                className="group px-8 py-4 rounded-full text-sm tracking-widest uppercase border border-white/30 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all duration-300"
                style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}
              >
                Custom Orders
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex gap-10 mt-14 pt-10 border-t border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {[
                { value: "2000+", label: "Happy Clients" },
                { value: "500+", label: "Designs" },
                { value: "10+", label: "Years Expertise" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#D4AF37" }}>
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-xs tracking-wider mt-1" style={{ fontFamily: "'Jost', sans-serif" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Models */}
          <div className="relative flex justify-center items-end h-[520px] lg:h-[640px]">
            {/* Second model (back) */}
            <motion.div
              className="absolute right-0 bottom-0 w-[240px] lg:w-[280px]"
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              style={{ zIndex: 1 }}
            >
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-3xl opacity-50"
                  style={{ background: "linear-gradient(135deg, #B26AD9, #7B2FBE)", filter: "blur(20px)" }}
                />
                <img
          src={HERO_IMG_2}
          alt="Model in silk saree with Aari blouse"
          className="relative rounded-3xl object-cover shadow-2xl"
          style={{ width: "100%", height: "400px", objectPosition: "top" }}
        />
              </div>
            </motion.div>

            {/* First model (front) */}
            <motion.div
              className="absolute left-0 bottom-0 w-[260px] lg:w-[300px]"
              initial={{ opacity: 0, x: -60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              style={{ zIndex: 2 }}
            >
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-3xl opacity-50"
                  style={{ background: "linear-gradient(135deg, #D4AF37, #B8860B)", filter: "blur(24px)" }}
                />
                <img
          src={HERO_IMG_1}
          alt="Model in luxurious bridal lehenga"
          className="relative rounded-3xl object-cover shadow-2xl"
          style={{ width: "100%", height: "460px", objectPosition: "top" }}
        />
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute top-8 left-1/2 -translate-x-1/2 z-10 bg-white/10 backdrop-blur-md border border-[#D4AF37]/40 rounded-full px-5 py-2"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-[#D4AF37] text-xs tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
                ✦ New Arrivals ✦
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF8FF] to-transparent" />
    </section>
  );
}
