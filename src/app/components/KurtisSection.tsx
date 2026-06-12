import { useState, useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const KURTIS = [
  { id: 1, name: "Vibrant Coral Floral Kurti", type: "Printed Kurtis", price: "₹2,800", img: "https://images.unsplash.com/photo-1622049605334-72e1e4432346?w=420&h=560&fit=crop&auto=format&tint=FF6B6B" },
  { id: 2, name: "Royal Purple Ethnic Kurti", type: "Designer Kurtis", price: "₹4,500", img: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=420&h=560&fit=crop&auto=format" },
  { id: 3, name: "Sunset Orange Casual Kurti", type: "Cotton Kurtis", price: "₹2,200", img: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=420&h=560&fit=crop&auto=format&tint=FF8C42" },
  { id: 4, name: "Deep Maroon Festive Kurti", type: "Festive Kurtis", price: "₹5,800", img: "https://images.unsplash.com/photo-1708534246055-d7b149acb731?w=420&h=560&fit=crop&auto=format" },
  { id: 5, name: "Emerald Green Cotton Kurta", type: "Cotton Kurtis", price: "₹1,900", img: "https://images.unsplash.com/photo-1597983073750-16f5ded1321f?w=420&h=560&fit=crop&auto=format" },
  { id: 6, name: "Ocean Blue Floral Kurti", type: "Printed Kurtis", price: "₹2,600", img: "https://images.unsplash.com/photo-1604436607823-d721dfe2df46?w=420&h=560&fit=crop&auto=format" },
  { id: 7, name: "Mustard Yellow Embroidered Kurti", type: "Designer Kurtis", price: "₹6,200", img: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=420&h=560&fit=crop&crop=faces&auto=format&tint=FFD93D" },
  { id: 8, name: "Rose Pink Silk Blend Festive Kurti", type: "Festive Kurtis", price: "₹7,500", img: "https://images.unsplash.com/photo-1614940685083-c5409b57da6e?w=420&h=560&fit=crop&auto=format&tint=FF69B4" },
  { id: 9, name: "Teal Chanderi Kurti Set", type: "Designer Kurtis", price: "₹8,800", img: "https://images.unsplash.com/photo-1618901185975-d59f7091bcfe?w=420&h=560&fit=crop&auto=format&tint=20B2AA" },
  { id: 10, name: "Peachy Block Print Cotton Kurti", type: "Cotton Kurtis", price: "₹3,100", img: "https://images.unsplash.com/photo-1693023656257-87c142566ad3?w=420&h=560&fit=crop&auto=format&tint=FFBF85" },
];

export function KurtisSection() {
  const [current, setCurrent] = useState(0);
  const visibleCount = 4;

  const prev = () => setCurrent((c) => Math.max(0, c - 1));
  const next = () => setCurrent((c) => Math.min(KURTIS.length - visibleCount, c + 1));

  const visible = KURTIS.slice(current, current + visibleCount);

  return (
    <section id="kurtis" className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-2" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
              — Everyday Elegance —
            </div>
            <h2 className="text-[#1A0A2E]" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
              Elegant Kurti Collection
            </h2>
          </motion.div>
          <div className="flex gap-3">
            <button
              onClick={prev}
              disabled={current === 0}
              className="w-11 h-11 rounded-full border border-[#B26AD9]/30 flex items-center justify-center text-[#B26AD9] hover:bg-[#B26AD9] hover:text-white hover:border-[#B26AD9] transition-all duration-300 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              disabled={current >= KURTIS.length - visibleCount}
              className="w-11 h-11 rounded-full border border-[#B26AD9] flex items-center justify-center bg-[#B26AD9] text-white hover:bg-[#7B2FBE] transition-all duration-300 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-5"
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {visible.map((kurti) => (
              <motion.div
                key={kurti.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="aspect-[3/4] bg-[#F3EAFD] overflow-hidden">
                  <img
                    src={kurti.img}
                    alt={kurti.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span
                    className="text-xs text-[#D4AF37] block mb-1"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 500 }}
                  >
                    {kurti.type}
                  </span>
                  <p className="text-white text-sm" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
                    {kurti.name}
                  </p>
                  <p className="text-[#D4AF37] text-sm mt-1" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700 }}>
                    {kurti.price}
                  </p>
                </div>
                <div
                  className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full"
                  style={{
                    background: "rgba(212,175,55,0.85)",
                    color: "#1A0A2E",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {kurti.type}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: KURTIS.length - visibleCount + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                background: i === current ? "#B26AD9" : "#D4AF37",
                opacity: i === current ? 1 : 0.3,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
