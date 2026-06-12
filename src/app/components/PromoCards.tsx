import { motion } from "motion/react";
import { Tag, Scissors, Sparkles } from "lucide-react";

const cards = [
  {
    icon: Tag,
    tag: "Festival Offer",
    title: "Flat 20% OFF on Selected Bridal Collections",
    cta: "Shop Now",
    href: "#collections",
    gradient: "from-[#B26AD9]/20 to-[#7B2FBE]/10",
    iconColor: "#B26AD9",
    accent: "#D4AF37",
  },
  {
    icon: Scissors,
    tag: "Custom Aari Work",
    title: "Design your dream blouse with our expert artisans",
    cta: "Book Consultation",
    href: "#custom",
    gradient: "from-[#D4AF37]/20 to-[#B8860B]/10",
    iconColor: "#D4AF37",
    accent: "#B26AD9",
  },
  {
    icon: Sparkles,
    tag: "New Arrivals",
    title: "Latest Sarees, Lehengas & Boutique Exclusives",
    cta: "Explore Collection",
    href: "#collections",
    gradient: "from-[#1A0A2E]/5 to-[#B26AD9]/10",
    iconColor: "#B26AD9",
    accent: "#D4AF37",
  },
];

export function PromoCards() {
  return (
    <section className="py-16 px-6 lg:px-10 max-w-[1400px] mx-auto -mt-8 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.tag}
              className={`relative group rounded-2xl p-7 border border-[#B26AD9]/20 bg-gradient-to-br ${card.gradient} backdrop-blur-sm overflow-hidden`}
              style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(16px)" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -4, boxShadow: `0 20px 60px rgba(178,106,217,0.2)` }}
            >
              {/* Glassmorphism inner bg */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/60 to-white/20 border border-white/50" />

              {/* Gold corner accent */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10"
                style={{ background: card.accent }}
              />

              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: `${card.iconColor}15`, border: `1px solid ${card.iconColor}30` }}
                  >
                    <Icon size={18} style={{ color: card.iconColor }} />
                  </div>
                  <span
                    className="text-xs tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{
                      color: card.iconColor,
                      background: `${card.iconColor}12`,
                      border: `1px solid ${card.iconColor}25`,
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 600,
                    }}
                  >
                    {card.tag}
                  </span>
                </div>

                <h3
                  className="mb-5 text-[#1A0A2E] leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.15rem" }}
                >
                  {card.title}
                </h3>

                <a
                  href={card.href}
                  className="inline-flex items-center gap-2 text-sm tracking-wider uppercase transition-all duration-300 group-hover:gap-3"
                  style={{
                    color: card.accent,
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {card.cta}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
