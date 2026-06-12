import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Subramaniam",
    location: "Chennai",
    role: "Bride",
    review: "The bridal lehenga exceeded all my expectations. The craftsmanship was simply stunning — every bead, every thread was placed with such love and precision. I felt like a queen on my wedding day.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&auto=format",
    outfit: "Bridal Lehenga",
  },
  {
    id: 2,
    name: "Nandhini Rajesh",
    location: "Coimbatore",
    role: "Customer",
    review: "My custom Aari blouse became the absolute highlight of my wedding. The needle work is exquisite — people kept asking me where I got it from. Butterflies Boutique is truly one of a kind.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&h=120&fit=crop&auto=format",
    outfit: "Custom Aari Blouse",
  },
  {
    id: 3,
    name: "Meera Krishnamurthy",
    location: "Bangalore",
    role: "Regular Customer",
    review: "The boutique perfectly blends elegance and tradition. I have bought three sarees from here and each one is more beautiful than the last. The quality of fabric and finishing is unmatched.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&auto=format",
    outfit: "Kanchipuram Saree",
  },
  {
    id: 4,
    name: "Divya Annamalai",
    location: "Madurai",
    role: "Bride",
    review: "From consultation to delivery, the entire experience was luxurious. They understood exactly what I wanted for my reception look and delivered something beyond my imagination. Truly outstanding.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1558203728-00f45181dd84?w=120&h=120&fit=crop&auto=format",
    outfit: "Reception Lehenga",
  },
  {
    id: 5,
    name: "Kavitha Selvaraj",
    location: "Salem",
    role: "Customer",
    review: "The Aari work on my blouse took my breath away. Every occasion I wear it, I get compliments. The team is so patient and skilled. Highly recommend for anyone looking for authentic craftsmanship.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1569913486515-b74bf7751574?w=120&h=120&fit=crop&auto=format",
    outfit: "Stone Work Blouse",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [auto]);

  const prev = () => { setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length); setAuto(false); };
  const next = () => { setCurrent((c) => (c + 1) % TESTIMONIALS.length); setAuto(false); };

  const t = TESTIMONIALS[current];

  return (
    <section className="py-20 bg-[#1A0A2E] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #B26AD9, transparent)", filter: "blur(80px)" }}
      />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-3" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — Happy Customers —
          </div>
          <h2 className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Words That Warm Our Hearts
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Quote icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}
              >
                <Quote size={20} className="text-[#D4AF37]" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={20} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Review */}
              <p
                className="text-white/80 mb-8 leading-relaxed"
                style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "clamp(1rem, 2vw, 1.3rem)" }}
              >
                "{t.review}"
              </p>

              {/* Avatar & name */}
              <div className="flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]/50"
                />
                <div className="text-left">
                  <div className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
                    {t.name}
                  </div>
                  <div className="text-[#D4AF37] text-sm" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}>
                    {t.outfit} · {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setAuto(false); }}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? "#D4AF37" : "rgba(212,175,55,0.3)",
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Secondary cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16">
          {TESTIMONIALS.slice(0, 3).map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              className="rounded-2xl p-6 border border-white/5"
              style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ background: "rgba(255,255,255,0.07)" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/30" />
                <div>
                  <div className="text-white text-sm" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>{testimonial.name}</div>
                  <div className="text-[#D4AF37]/60 text-xs" style={{ fontFamily: "'Jost', sans-serif" }}>{testimonial.location}</div>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} size={12} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-white/50 text-sm leading-relaxed line-clamp-3" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
                "{testimonial.review}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
