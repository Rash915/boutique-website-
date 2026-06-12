import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { mockProducts, type Product } from "../../data/mockProducts";

const CATEGORIES = ["All", "Sarees", "Lehengas", "Kurtis", "Aari Blouses", "Kids", "Bridal", "Festive"];

function ProductCard({ product }: { product: Product }) {
  const [wishlist, setWishlist] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <Link to={`/product/${product.id}`} className="block">
      <motion.div
        className="group relative rounded-2xl overflow-hidden bg-white border border-[#B26AD9]/10"
        style={{ boxShadow: "0 4px 24px rgba(178,106,217,0.07)" }}
        whileHover={{ y: -6, boxShadow: "0 16px 48px rgba(178,106,217,0.18)" }}
        transition={{ duration: 0.3 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] bg-[#F3EAFD]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 cursor-pointer"
            style={{ objectPosition: "top" }}
          />

          {/* Category tag */}
          <div
            className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full"
            style={{
              background: "rgba(178,106,217,0.85)",
              color: "white",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 500,
              backdropFilter: "blur(8px)",
            }}
          >
            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </div>

          {/* Hover overlay icons */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="absolute inset-0 bg-[#1A0A2E]/40 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <motion.button
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-[#D4AF37] transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    setWishlist(!wishlist);
                  }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Heart size={18} className={wishlist ? "fill-red-500 text-red-500" : "text-[#1A0A2E]"} />
                </motion.button>
                <motion.button
                  className="w-11 h-11 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-lg hover:bg-[#B8860B] transition-colors"
                  onClick={(e) => e.preventDefault()}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <ShoppingBag size={18} className="text-[#1A0A2E]" />
                </motion.button>
                <motion.button
                  className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-[#D4AF37] transition-colors"
                  onClick={(e) => e.preventDefault()}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <Eye size={18} className="text-[#1A0A2E]" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info */}
        <div className="p-4">
          <h4
            className="text-[#1A0A2E] mb-1 truncate"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.95rem" }}
          >
            {product.name}
          </h4>
          <div className="flex items-center justify-between">
            <span
              className="text-[#B26AD9]"
              style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700, fontSize: "1rem" }}
            >
              ₹{product.discountPrice || product.price}
            </span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={11}
                  className={i < Math.floor(product.rating) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-gray-200"}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function FeaturedCollections() {
  const [activeCategory, setActiveCategory] = useState("All");

  const getCategoryValue = (label: string) => {
    const map: { [key: string]: string } = {
      "All": "",
      "Sarees": "sarees",
      "Lehengas": "lehengas",
      "Kurtis": "kurtis",
      "Aari Blouses": "aari-blouses",
      "Kids": "kids-collection",
      "Bridal": "bridal-collection",
      "Festive": "festive-collection",
    };
    return map[label];
  };

  const filtered = activeCategory === "All"
    ? mockProducts
    : mockProducts.filter((p) => p.category === getCategoryValue(activeCategory));

  return (
    <section id="collections" className="py-20 px-6 lg:px-10 bg-[#FAF8FF] relative overflow-hidden">
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23B26AD9' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mb-3 text-xs tracking-[0.3em] uppercase text-[#D4AF37]" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 600 }}>
            — Curated For You —
          </div>
          <h2 className="text-[#1A0A2E] mb-4" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Our Signature Collections
          </h2>
          <p className="text-[#7B5F99] max-w-xl mx-auto" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "1.05rem" }}>
            Explore our curated collection crafted with elegance, tradition, and modern sophistication.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm transition-all duration-300"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                background: activeCategory === cat ? "linear-gradient(135deg, #B26AD9, #7B2FBE)" : "transparent",
                color: activeCategory === cat ? "white" : "#7B5F99",
                border: activeCategory === cat ? "none" : "1px solid #B26AD9/30",
                borderColor: activeCategory === cat ? "transparent" : "rgba(178,106,217,0.3)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
                layout
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
