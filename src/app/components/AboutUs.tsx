import { motion } from "motion/react";

const ABOUT_IMG = "https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?w=640&h=780&fit=crop&auto=format";

export function AboutUs() {
  return (
    <section id="about" className="py-20 bg-[#FAF8FF] relative overflow-hidden">
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23B26AD9' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Decorative frame */}
              <div
                className="absolute -top-6 -left-6 w-full h-full rounded-3xl"
                style={{ border: "2px solid rgba(212,175,55,0.3)", borderRadius: "1.5rem" }}
              />
              <img
                src={ABOUT_IMG}
                alt="Butterflies Boutique story"
                className="relative rounded-3xl w-full object-cover object-top shadow-2xl"
                style={{ height: "520px" }}
              />
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ border: "1px solid rgba(178,106,217,0.15)" }}
              >
                <div className="text-4xl mb-1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, color: "#B26AD9" }}>10+</div>
                <div className="text-xs tracking-wider text-[#7B5F99]" style={{ fontFamily: "'Jost', sans-serif" }}>Years of Artistry</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-4" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
              — Our Story —
            </div>
            <h2 className="text-[#1A0A2E] mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              The Story Behind{" "}
              <span className="italic" style={{ color: "#B26AD9" }}>Butterflies Boutique</span>
            </h2>
            <p className="text-[#7B5F99] mb-6 leading-relaxed" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}>
              Blink and it's stitched. 1-hour express tailoring is here !!!!
              Butterflies Boutique was created to celebrate the beauty, confidence, and individuality of every woman. We blend timeless Indian traditions with contemporary fashion to craft pieces that make every occasion unforgettable.
            </p>
            <p className="text-[#7B5F99] mb-8 leading-relaxed" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}>
              From our atelier in the heart of Tamil Nadu, our master craftswomen pour love and expertise into every creation — whether it is a bridal lehenga that carries the weight of a precious moment, or a casual kurti that makes a woman feel effortlessly beautiful.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { label: "Handcrafted pieces", value: "500+" },
                { label: "Happy brides", value: "300+" },
                { label: "Years in fashion", value: "10+" },
                { label: "Cities served", value: "50+" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(178,106,217,0.1)", border: "1px solid rgba(178,106,217,0.2)" }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: "#D4AF37" }} />
                  </div>
                  <div>
                    <div className="text-xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#1A0A2E" }}>{stat.value}</div>
                    <div className="text-xs text-[#7B5F99]" style={{ fontFamily: "'Jost', sans-serif" }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm tracking-widest uppercase"
              style={{
                background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
                color: "white",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 700,
                boxShadow: "0 8px 24px rgba(178,106,217,0.35)",
              }}
            >
              Get In Touch →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
