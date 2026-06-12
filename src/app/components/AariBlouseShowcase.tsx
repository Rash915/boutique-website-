import { motion } from "motion/react";
import { Scissors } from "lucide-react";

const BLOUSES = [
  { id: 1, title: "Bridal Aari Masterpiece", desc: "Front View", img: "https://images.unsplash.com/photo-1654758790049-8ad380620acc?w=560&h=700&fit=crop&auto=format", tag: "Bridal Design" },
  { id: 2, title: "Stone Work Elegance", desc: "Stone Work Design", img: "https://images.unsplash.com/photo-1756483488645-5973a1a92e33?w=560&h=700&fit=crop&auto=format", tag: "Stone Work" },
  { id: 3, title: "Custom Embroidery", desc: "Back View Detail", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=560&h=700&fit=crop&auto=format", tag: "Custom Embroidery" },
  { id: 4, title: "Silk Thread Artistry", desc: "Designer Sample", img: "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=560&h=700&fit=crop&auto=format", tag: "Silk Thread" },
];

export function AariBlouseShowcase() {
  return (
    <section id="aari" className="py-20 bg-[#1A0A2E] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3Ccircle cx='10' cy='10' r='1'/%3E%3Ccircle cx='50' cy='10' r='1'/%3E%3Ccircle cx='10' cy='50' r='1'/%3E%3Ccircle cx='50' cy='50' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #B26AD9, transparent)", filter: "blur(60px)" }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-4 px-5 py-2 rounded-full border border-[#D4AF37]/30"
            style={{ background: "rgba(212,175,55,0.08)" }}
          >
            <Scissors size={14} className="text-[#D4AF37]" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#D4AF37]" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
              Handcrafted Artistry
            </span>
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Handcrafted Aari{" "}
            <span style={{ background: "linear-gradient(135deg, #D4AF37, #F0D060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Masterpieces
            </span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}>
            Every thread tells a story. Our master artisans bring your dream blouse to life with intricate needle artistry passed down through generations.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {BLOUSES.map((blouse, i) => (
            <motion.div
              key={blouse.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="aspect-[3/4] bg-[#2D1052] overflow-hidden">
                <img
                  src={blouse.img}
                  alt={blouse.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-115"
                  style={{ transition: "transform 0.7s ease" }}
                />
              </div>

              {/* Always visible gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E] via-transparent to-transparent opacity-60" />

              {/* Hover zoom glow */}
              <div className="absolute inset-0 ring-2 ring-[#D4AF37]/0 group-hover:ring-[#D4AF37]/60 rounded-2xl transition-all duration-300" />

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div
                  className="text-xs px-3 py-0.5 rounded-full inline-block mb-2"
                  style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.4)", color: "#D4AF37", fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                >
                  {blouse.tag}
                </div>
                <p className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
                  {blouse.title}
                </p>
                <p className="text-white/50 text-sm mt-0.5" style={{ fontFamily: "'Jost', sans-serif" }}>
                  {blouse.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-white/40 mb-6 text-sm tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif" }}>
            Want something uniquely yours?
          </p>
          <a
            href="#custom"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:gap-4"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #B8860B)",
              color: "#1A0A2E",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 700,
              boxShadow: "0 8px 32px rgba(212,175,55,0.35)",
            }}
          >
            <Scissors size={16} />
            Customize Your Design
          </a>
        </motion.div>
      </div>
    </section>
  );
}
