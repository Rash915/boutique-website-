import { motion } from "motion/react";
import { Gem, Scissors, Leaf, Users } from "lucide-react";

const FEATURES = [
  {
    icon: Gem,
    title: "Premium Craftsmanship",
    desc: "Handcrafted detailing by expert artisans with decades of experience in traditional Indian textile arts.",
    color: "#B26AD9",
  },
  {
    icon: Scissors,
    title: "Custom Tailoring",
    desc: "Personalized designs made exclusively for you. Every stitch, every bead, every thread — crafted to perfection.",
    color: "#D4AF37",
  },
  {
    icon: Leaf,
    title: "Quality Fabrics",
    desc: "Premium materials sourced from the finest weavers across India, with lasting comfort and enduring beauty.",
    color: "#B26AD9",
  },
  {
    icon: Users,
    title: "Trusted Boutique",
    desc: "Over 2000 happy customers and counting. Your satisfaction and confidence are our greatest achievements.",
    color: "#D4AF37",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-3" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — Our Promise —
          </div>
          <h2 className="text-[#1A0A2E]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Why Choose Butterflies Boutique?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                className="group relative text-center p-8 rounded-2xl border border-[#B26AD9]/10 bg-[#FAF8FF] hover:bg-white transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(178,106,217,0.15)" }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${f.color}15`, border: `1px solid ${f.color}30` }}
                >
                  <Icon size={26} style={{ color: f.color }} />
                </div>

                {/* Gold line */}
                <div
                  className="w-10 h-0.5 mx-auto mb-4"
                  style={{ background: `linear-gradient(90deg, transparent, ${f.color}, transparent)` }}
                />

                <h3
                  className="text-[#1A0A2E] mb-3"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-[#7B5F99] leading-relaxed"
                  style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "0.9rem" }}
                >
                  {f.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
