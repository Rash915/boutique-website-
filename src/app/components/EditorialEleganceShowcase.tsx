import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function EditorialEleganceShowcase() {
  return (
    <section className="py-0 px-0 bg-[#FFFCF9] overflow-hidden relative">
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-4 pointer-events-none z-0"
        style={{
          backgroundImage:
  'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg stroke=\'%23B26AD9\' stroke-width=\'0.5\' fill=\'none\'%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'30\'/%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'20\'/%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'10\'/%3E%3Cpath d=\'M 10 40 L 70 40 M 40 10 L 40 70\'/%3E%3Cpath d=\'M 20 20 L 60 60 M 60 20 L 20 60\'/%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      <div className="flex h-screen max-h-screen relative z-10">
        {/* Left Side - Models (60%) */}
        <motion.div
          className="hidden lg:flex w-3/5 bg-gradient-to-br from-[#FFFCF9] via-[#FFF9F3] to-[#FFF6EE] relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Models Container */}
          <div className="flex w-full h-full items-end justify-center gap-8 px-12">
            {/* Model 1 - Silk Saree */}
            <motion.div
              className="relative h-full w-1/2 flex items-end justify-center overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <img
                src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&h=1200&fit=crop&auto=format"
                alt="Silk Saree with Zari Weaving"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/5 via-transparent to-transparent" />
            </motion.div>

            {/* Model 2 - Designer Lehenga */}
            <motion.div
              className="relative h-full w-1/2 flex items-end justify-center overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            >
              <img
                src="https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=500&h=1200&fit=crop&auto=format"
                alt="Designer Lehenga with Aari Embroidery Blouse"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A2E]/5 via-transparent to-transparent" />
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFFCF9] via-[#FFFCF9]/50 to-transparent pointer-events-none" />
        </motion.div>

        {/* Right Side - Editorial Content (40%) */}
        <motion.div
          className="w-full lg:w-2/5 flex flex-col justify-center px-8 lg:px-16 py-12 lg:py-0 bg-[#FFFCF9]"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-px bg-[#D4AF37]" />
              <span
                className="text-xs tracking-[0.35em] uppercase font-light text-[#B26AD9]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Crafted Heritage
              </span>
            </div>
          </motion.div>

          <motion.h2
            className="mb-8 leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              color: "#1A0A2E",
              letterSpacing: "-0.3px",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Timeless Ethnic Elegance
          </motion.h2>

          <motion.div
            className="w-16 h-px mb-8 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/20"
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{ transformOrigin: "left" }}
          />

          <motion.p
            className="mb-12 leading-relaxed"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontWeight: 300,
              fontSize: "1.05rem",
              color: "#6B5B75",
              lineHeight: "1.9",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Discover handcrafted sarees, designer blouses, Aari embroidery collections, festive wear, custom tailoring, and premium ethnic fashion curated for every special occasion. Each piece is a celebration of heritage and artistry.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <motion.button
              className="group relative px-10 py-4 rounded-sm overflow-hidden font-light transition-all duration-300"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
                color: "white",
                fontSize: "1rem",
                letterSpacing: "0.05em",
                boxShadow: "0 8px 24px rgba(178,106,217,0.2)",
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 12px 36px rgba(178,106,217,0.3)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="flex items-center gap-3 relative z-10">
                Explore Collections
                <motion.span
                  className="inline-block"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight size={18} strokeWidth={1.5} />
                </motion.span>
              </span>

              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#7B2FBE] to-[#B26AD9]"
                initial={{ x: "100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
                style={{ zIndex: 0 }}
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Mobile Layout */}
        <div className="lg:hidden w-full flex flex-col">
          <div className="flex gap-2 h-96 overflow-hidden">
            <motion.img
              src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=300&h=500&fit=crop&auto=format"
              alt="Silk Saree Model"
              className="flex-1 object-cover object-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <motion.img
              src="https://images.unsplash.com/photo-1629118477133-b8b1499f2b8a?w=300&h=500&fit=crop&auto=format"
              alt="Designer Lehenga Model"
              className="flex-1 object-cover object-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 py-8 bg-[#FFFCF9]">
            <div className="mb-6 flex items-center gap-2">
              <div className="w-8 h-px bg-[#D4AF37]" />
              <span
                className="text-xs tracking-[0.35em] uppercase font-light text-[#B26AD9]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Crafted Heritage
              </span>
            </div>

            <h2
              className="text-2xl mb-6 leading-tight"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                color: "#1A0A2E",
              }}
            >
              Timeless Ethnic Elegance
            </h2>

            <div className="w-12 h-px mb-6 bg-gradient-to-r from-[#D4AF37] to-[#D4AF37]/20" />

            <p
              className="mb-8 leading-relaxed text-sm"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontWeight: 300,
                color: "#6B5B75",
                lineHeight: "1.8",
              }}
            >
              Discover handcrafted sarees, designer blouses, Aari embroidery collections, festive wear, custom tailoring, and premium ethnic fashion curated for every special occasion.
            </p>

            <button
              className="w-full px-8 py-3 rounded-sm font-light"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
                color: "white",
                letterSpacing: "0.05em",
              }}
            >
              <span className="flex items-center justify-center gap-2">
                Explore Collections
                <ArrowRight size={16} strokeWidth={1.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
