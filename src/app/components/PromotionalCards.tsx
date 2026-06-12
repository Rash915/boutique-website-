import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function PromotionalCards() {
  return (
    <section className="py-20 px-6 lg:px-10 bg-[#FFFBF7] relative overflow-hidden">
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23D4AF37' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-2" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — Exclusive Collections —
          </div>
          <h2 className="text-[#1A0A2E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)" }}>
            Discover Your Perfect Style
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Card - Sarees */}
          <motion.div
            className="group relative h-[550px] rounded-3xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=700&fit=crop&auto=format"
                alt="Exclusive Saree Collections"
                className="w-full h-full object-cover object-center"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0A2E]/30 via-[#1A0A2E]/60 to-[#1A0A2E]/85" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-8 lg:p-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <p
                  className="text-xs tracking-[0.2em] uppercase mb-4"
                  style={{
                    color: "#D4AF37",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Luxury Heritage
                </p>

                <h3
                  className="text-white mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                    lineHeight: "1.2",
                  }}
                >
                  Exclusive Saree Collections
                </h3>

                <p
                  className="text-white/80 mb-8"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.95rem",
                    lineHeight: "1.6",
                  }}
                >
                  Premium silk sarees and designer lehengas, hand-selected for elegance and luxury.
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-4">
                  <button
                    className="px-6 py-3 rounded-full text-sm tracking-widest uppercase transition-all duration-300 flex items-center gap-2 font-medium"
                    style={{
                      background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
                      color: "white",
                      fontFamily: "'Jost', sans-serif",
                      boxShadow: "0 8px 25px rgba(178,106,217,0.3)",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLButtonElement).style.boxShadow = "0 12px 35px rgba(178,106,217,0.4)";
                      (e.target as HTMLButtonElement).style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLButtonElement).style.boxShadow = "0 8px 25px rgba(178,106,217,0.3)";
                      (e.target as HTMLButtonElement).style.transform = "translateY(0)";
                    }}
                  >
                    Shop This
                    <ArrowRight size={16} />
                  </button>

                  <button
                    className="px-6 py-3 rounded-full text-sm tracking-widest uppercase transition-all duration-300 font-medium"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "white",
                      fontFamily: "'Jost', sans-serif",
                      border: "1px solid rgba(255,255,255,0.3)",
                      backdropFilter: "blur(8px)",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLButtonElement).style.background = "rgba(255,255,255,0.25)";
                      (e.target as HTMLButtonElement).style.boxShadow = "0 8px 20px rgba(255,255,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)";
                      (e.target as HTMLButtonElement).style.boxShadow = "none";
                    }}
                  >
                    Shop All
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Card - Custom Embroidery */}
          <motion.div
            className="group relative h-[550px] rounded-3xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            {/* Background Image */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.img
                src="https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=800&h=700&fit=crop&auto=format"
                alt="Custom Embroidery Service"
                className="w-full h-full object-cover object-center"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A0A2E]/30 via-[#1A0A2E]/60 to-[#1A0A2E]/85" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-8 lg:p-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div
                  className="inline-flex items-center px-4 py-2 rounded-full mb-4"
                  style={{
                    background: "rgba(212,175,55,0.2)",
                    border: "1px solid rgba(212,175,55,0.4)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <p
                    className="text-xs tracking-[0.15em] uppercase"
                    style={{
                      color: "#D4AF37",
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    Crafted Just For You
                  </p>
                </div>

                <h3
                  className="text-white mb-6"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                    lineHeight: "1.2",
                  }}
                >
                  Custom Embroidery
                </h3>

                <p
                  className="text-white/80 mb-8"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.95rem",
                    lineHeight: "1.6",
                  }}
                >
                  Personalized designs tailored to your vision. Transform your ethnic wear into a masterpiece.
                </p>

                {/* CTA Button */}
                <button
                  className="w-fit px-6 py-3 rounded-full text-sm tracking-widest uppercase transition-all duration-300 flex items-center gap-2 font-medium"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #B8860B)",
                    color: "#1A0A2E",
                    fontFamily: "'Jost', sans-serif",
                    boxShadow: "0 8px 25px rgba(212,175,55,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLButtonElement).style.boxShadow = "0 12px 35px rgba(212,175,55,0.4)";
                    (e.target as HTMLButtonElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLButtonElement).style.boxShadow = "0 8px 25px rgba(212,175,55,0.3)";
                    (e.target as HTMLButtonElement).style.transform = "translateY(0)";
                  }}
                >
                  Contact Us
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
