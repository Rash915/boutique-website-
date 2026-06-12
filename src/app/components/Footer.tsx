import { motion } from "motion/react";
import { Instagram, Facebook, MessageCircle, Phone, Mail, MapPin, Heart } from "lucide-react";

const QUICK_LINKS = ["Home", "Collections", "About", "Contact"];
const COLLECTIONS = ["Sarees", "Lehengas", "Kurtis", "Aari Blouses"];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0D0520] text-white pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Column 1: Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <circle cx="20" cy="20" r="20" fill="url(#footerLogoGrad)" />
                  <path d="M20 8 C14 12 10 16 12 22 C14 28 20 30 20 30 C20 30 26 28 28 22 C30 16 26 12 20 8Z" fill="white" opacity="0.9" />
                  <path d="M16 18 C14 15 11 14 10 16 C9 18 11 22 16 22 Z" fill="#D4AF37" opacity="0.8" />
                  <path d="M24 18 C26 15 29 14 30 16 C31 18 29 22 24 22 Z" fill="#D4AF37" opacity="0.8" />
                  <circle cx="20" cy="20" r="3" fill="#D4AF37" />
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="40" y2="40">
                      <stop offset="0%" stopColor="#B26AD9" />
                      <stop offset="100%" stopColor="#7B2FBE" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}>Butterflies</div>
                <div style={{ color: "#D4AF37", fontFamily: "'Jost', sans-serif", fontWeight: 500, fontSize: "0.65rem", letterSpacing: "0.25em" }}>
                  BOUTIQUE
                </div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}>
              Elegance crafted with tradition and artistry. Where every woman discovers her most beautiful self.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: MessageCircle, label: "WhatsApp" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ background: "rgba(178,106,217,0.15)", border: "1px solid rgba(178,106,217,0.2)" }}
                  aria-label={label}
                >
                  <Icon size={16} className="text-[#B26AD9]" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white mb-5 text-sm tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700, color: "#D4AF37" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    <span className="w-4 h-[1px] bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/70 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Collections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white mb-5 text-sm tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700, color: "#D4AF37" }}>
              Collections
            </h4>
            <ul className="space-y-3">
              {COLLECTIONS.map((col) => (
                <li key={col}>
                  <a
                    href="#collections"
                    className="text-white/50 text-sm hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    <span className="w-4 h-[1px] bg-[#D4AF37]/0 group-hover:bg-[#D4AF37]/70 transition-all duration-300" />
                    {col}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-white mb-5 text-sm tracking-widest uppercase" style={{ fontFamily: "'Jost', sans-serif", fontWeight: 700, color: "#D4AF37" }}>
              Contact Us
            </h4>
            <ul className="space-y-4">
              {[
                { Icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
                { Icon: Mail, text: "hello@butterfliesboutique.in", href: "mailto:hello@butterfliesboutique.in" },
                { Icon: MapPin, text: "123 Silk Street, Coimbatore, Tamil Nadu 641001", href: "#" },
              ].map(({ Icon, text, href }) => (
                <li key={text}>
                  <a
                    href={href}
                    className="flex items-start gap-3 text-white/50 text-sm hover:text-[#D4AF37] transition-colors duration-300"
                    style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300 }}
                  >
                    <Icon size={15} className="text-[#B26AD9] mt-0.5 flex-shrink-0" />
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs" style={{ fontFamily: "'Jost', sans-serif" }}>
            © 2025 Butterflies Boutique. All rights reserved.
          </p>
          <p className="text-white/20 text-xs flex items-center gap-1" style={{ fontFamily: "'Jost', sans-serif" }}>
            Crafted with <Heart size={11} className="text-[#B26AD9]" /> for every beautiful woman
          </p>
        </div>
      </div>
    </footer>
  );
}
