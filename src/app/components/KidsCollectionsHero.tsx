import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function KidsCollectionsHero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Traditional Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-4 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23D4AF37' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        initial={{ scale: 1 }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="https://i.pinimg.com/originals/f1/f3/fe/f1f3fe84bcd56a467d703a5818965289.jpg"
          alt="Premium Kids Fashion Collection"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Warm Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A0A2E]/45 via-[#1A0A2E]/20 to-[#1A0A2E]/45" />

      {/* Content Card */}
      <motion.div
        className="relative z-10 max-w-[500px] mx-auto px-6"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* White Card Container */}
        <div
          className="backdrop-blur-md rounded-2xl p-10 lg:p-14 text-center"
          style={{
            background: "rgba(255, 255, 255, 0.92)",
            boxShadow: "0 20px 60px rgba(26, 10, 46, 0.2), 0 0 1px rgba(255, 255, 255, 0.5) inset",
            border: "1px solid rgba(255, 255, 255, 0.7)",
          }}
        >
          {/* Small Label */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-xs tracking-[0.3em] uppercase mb-4" style={{
              color: "#D4AF37",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.15em",
            }}>
              ✨ Premium Kids Fashion ✨
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-[#1A0A2E] mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              lineHeight: "1.2",
              letterSpacing: "-0.02em",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Kids Collections
          </motion.h1>

          {/* Decorative Line */}
          <motion.div
            className="h-1 w-12 mx-auto mb-6 rounded-full"
            style={{ background: "linear-gradient(90deg, #B26AD9, #D4AF37)" }}
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          />

          {/* Description */}
          <motion.p
            className="text-[#6B5B75] mb-8"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "1rem",
              lineHeight: "1.7",
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
          >
            Discover exquisite ethnic wear designed for your precious ones. Every piece celebrates tradition with contemporary elegance.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            className="px-10 py-4 rounded-full text-sm tracking-widest uppercase font-medium transition-all duration-300 inline-flex items-center gap-2"
            style={{
              background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
              color: "white",
              fontFamily: "'Jost', sans-serif",
              boxShadow: "0 10px 30px rgba(178,106,217,0.35)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.boxShadow = "0 15px 40px rgba(178,106,217,0.45)";
              (e.target as HTMLButtonElement).style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.boxShadow = "0 10px 30px rgba(178,106,217,0.35)";
              (e.target as HTMLButtonElement).style.transform = "translateY(0)";
            }}
          >
            Shop Now
            <ArrowRight size={18} />
          </motion.button>
        </div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute -top-10 -right-10 w-20 h-20 rounded-full opacity-10 hidden lg:block"
          style={{ background: "linear-gradient(135deg, #D4AF37, #B26AD9)" }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full opacity-10 hidden lg:block"
          style={{ background: "linear-gradient(135deg, #B26AD9, #D4AF37)" }}
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
        />
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-white text-xs tracking-widest uppercase" style={{
          fontFamily: "'Jost', sans-serif",
          fontWeight: 500,
        }}>
          Scroll to Explore
        </p>
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/60 rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}
