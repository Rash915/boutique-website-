import { motion } from "motion/react";
import { Instagram } from "lucide-react";

const GALLERY = [
  { id: 1, img: "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=400&h=400&fit=crop&auto=format", tag: "Bridal" },
  { id: 2, img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=400&fit=crop&auto=format", tag: "Saree" },
  { id: 3, img: "https://images.unsplash.com/photo-1756483488645-5973a1a92e33?w=400&h=400&fit=crop&auto=format", tag: "Lehenga" },
  { id: 4, img: "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=400&h=400&fit=crop&auto=format", tag: "Bridal" },
  { id: 5, img: "https://images.unsplash.com/photo-1618901185975-d59f7091bcfe?w=400&h=400&fit=crop&auto=format", tag: "Saree" },
  { id: 6, img: "https://images.unsplash.com/photo-1708534246051-7f47b279e94b?w=400&h=400&fit=crop&auto=format", tag: "Kurti" },
  { id: 7, img: "https://images.unsplash.com/photo-1614940685083-c5409b57da6e?w=400&h=400&fit=crop&auto=format", tag: "Saree" },
  { id: 8, img: "https://images.unsplash.com/photo-1654758790049-8ad380620acc?w=400&h=400&fit=crop&auto=format", tag: "Boutique" },
  { id: 9, img: "https://images.unsplash.com/photo-1610047520958-b42ebcd2f6cb?w=400&h=400&fit=crop&auto=format", tag: "Lehenga" },
];

export function InstagramGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-3" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — @butterfliesboutique —
          </div>
          <h2 className="text-[#1A0A2E] mb-2" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Styled By Our Customers
          </h2>
          <p className="text-[#7B5F99]" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
            Real women, real moments, real elegance. Follow us on Instagram.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
          {GALLERY.map((item, i) => (
            <motion.div
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
            >
              <img
                src={item.img}
                alt={`${item.tag} style`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/80 to-[#B26AD9]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                <Instagram size={24} className="text-white" />
                <span className="text-white text-xs tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
                  View on Instagram
                </span>
              </div>

              {/* Tag */}
              <div
                className="absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: "rgba(212,175,55,0.9)",
                  color: "#1A0A2E",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.65rem",
                }}
              >
                #{item.tag}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Follow button */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-sm tracking-widest uppercase border-2 transition-all duration-300 hover:bg-[#B26AD9] hover:text-white hover:border-[#B26AD9]"
            style={{
              borderColor: "#B26AD9",
              color: "#B26AD9",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 700,
            }}
          >
            <Instagram size={18} />
            Follow @butterfliesboutique
          </a>
        </motion.div>
      </div>
    </section>
  );
}
