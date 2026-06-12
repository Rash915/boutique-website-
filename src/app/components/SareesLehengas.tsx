import { motion } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

const ITEMS = [
  { id: 1, name: "Bridal Kanchipuram Saree", tag: "Bridal Sarees", price: "₹35,000", img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&h=620&fit=crop&auto=format" },
  { id: 2, name: "Royal Bridal Lehenga", tag: "Bridal Lehengas", price: "₹65,000", img: "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?w=500&h=780&fit=crop&auto=format" },
  { id: 3, name: "Silk Embroidered Saree", tag: "Silk Sarees", price: "₹18,000", img: "https://images.unsplash.com/photo-1618901185975-d59f7091bcfe?w=500&h=650&fit=crop&auto=format" },
  { id: 4, name: "Embroidered Lehenga", tag: "Embroidered Lehengas", price: "₹42,000", img: "https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=500&h=720&fit=crop&auto=format" },
  { id: 5, name: "Orange Silk Saree", tag: "Silk Sarees", price: "₹22,000", img: "https://images.unsplash.com/photo-1614940685083-c5409b57da6e?w=500&h=680&fit=crop&auto=format" },
  { id: 6, name: "Reception Lehenga", tag: "Reception Lehengas", price: "₹55,000", img: "https://images.unsplash.com/photo-1610047520958-b42ebcd2f6cb?w=500&h=760&fit=crop&auto=format" },
  { id: 7, name: "Blue Patola Saree", tag: "Designer Sarees", price: "₹28,000", img: "https://images.unsplash.com/photo-1610189012906-4c0aa9b9781e?w=500&h=640&fit=crop&auto=format" },
  { id: 8, name: "Party Wear Lehenga", tag: "Party Wear", price: "₹32,000", img: "https://images.unsplash.com/photo-1668371459824-094a960a227d?w=500&h=700&fit=crop&auto=format" },
  { id: 9, name: "Black Designer Saree", tag: "Designer Sarees", price: "₹14,500", img: "https://images.unsplash.com/photo-1572470176170-98fa8abcb741?w=500&h=610&fit=crop&auto=format" },
  { id: 10, name: "Walking Silk Saree", tag: "Silk Sarees", price: "₹16,000", img: "https://images.unsplash.com/photo-1739429942851-9083ee185d3d?w=500&h=750&fit=crop&auto=format" },
  { id: 11, name: "Maroon Bridal Lehenga", tag: "Bridal Lehengas", price: "₹72,000", img: "https://images.unsplash.com/photo-1756483488645-5973a1a92e33?w=500&h=800&fit=crop&auto=format" },
  { id: 12, name: "Blue Georgette Saree", tag: "Designer Sarees", price: "₹11,500", img: "https://images.unsplash.com/photo-1693023656257-87c142566ad3?w=500&h=660&fit=crop&auto=format" },
];

export function SareesLehengas() {
  return (
    <section id="sarees" className="py-20 px-6 lg:px-10 bg-[#FAF8FF] relative overflow-hidden">
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23B26AD9' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      <div className="max-w-[1400px] mx-auto px-0 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[0.3em] uppercase text-[#D4AF37] mb-2" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — Royal Indian Heritage —
          </div>
          <h2 className="text-[#1A0A2E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            Royal Sarees & Designer Lehengas
          </h2>
          <p className="text-[#7B5F99] max-w-xl mx-auto px-4 lg:px-0" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}>
            From bridal grandeur to festive elegance — discover pieces that tell your story.
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <ResponsiveMasonry columnsCountBreakPoints={{ 320: 2, 768: 3, 1024: 4 }}>
          <Masonry gutter="16px">
            {ITEMS.map((item, i) => (
              <motion.div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-auto object-cover object-top"
                  style={{ display: "block" }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/85 via-[#1A0A2E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span
                    className="inline-block text-xs px-3 py-0.5 rounded-full mb-2"
                    style={{ background: "rgba(212,175,55,0.9)", color: "#1A0A2E", fontFamily: "'Jost', sans-serif", fontWeight: 600 }}
                  >
                    {item.tag}
                  </span>
                  <p className="text-white" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem" }}>
                    {item.name}
                  </p>
                  <p className="text-[#D4AF37] mt-1" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700 }}>
                    {item.price}
                  </p>
                </div>
                {/* Tag badge */}
                <div
                  className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full"
                  style={{
                    background: "rgba(178,106,217,0.85)",
                    color: "white",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 500,
                    backdropFilter: "blur(8px)",
                    fontSize: "0.7rem",
                  }}
                >
                  {item.tag}
                </div>
              </motion.div>
            ))}
          </Masonry>
        </ResponsiveMasonry>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href="#collections"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm tracking-widest uppercase"
            style={{
              background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 700,
              boxShadow: "0 8px 32px rgba(178,106,217,0.35)",
            }}
          >
            View All Collections →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
