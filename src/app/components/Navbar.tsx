import { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Collections",
    href: "#",
    sub: [
      { label: "Sarees", href: "/sarees" },
      { label: "Lehengas", href: "/lehengas" },
      { label: "Kurtis", href: "/kurtis" },
      { label: "Aari Blouses", href: "/aari-blouses" },
      { label: "Kids Collection", href: "/kids-collection" },
      { label: "Bridal Collection", href: "/bridal-collection" },
      { label: "Festive Collection", href: "/festive-collection" },
      { label: "New Arrivals", href: "/new-arrivals" }
    ]
  },
  { label: "Custom Designs", href: "/custom-design" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(2);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/97 backdrop-blur-xl shadow-lg shadow-purple-200/30 border-b border-purple-100/60"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Left Icons */}
          <div className="flex items-center gap-6">
            {/* Search Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-full transition-all duration-300 hover:bg-purple-100/40 ${
                scrolled ? "text-gray-800" : "text-white/90"
              }`}
            >
              <Search size={22} strokeWidth={1.5} />
            </motion.button>

            {/* Wishlist Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-full transition-all duration-300 hover:bg-purple-100/40 ${
                scrolled ? "text-gray-800" : "text-white/90"
              }`}
            >
              <Heart size={22} strokeWidth={1.5} />
            </motion.button>
          </div>

          {/* Center Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="relative w-12 h-12">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
                <circle cx="20" cy="20" r="20" fill="url(#logoGrad)" />
                <path d="M20 8 C14 12 10 16 12 22 C14 28 20 30 20 30 C20 30 26 28 28 22 C30 16 26 12 20 8Z" fill="white" opacity="0.95" />
                <path d="M16 18 C14 15 11 14 10 16 C9 18 11 22 16 22 Z" fill="#D4AF37" opacity="0.9" />
                <path d="M24 18 C26 15 29 14 30 16 C31 18 29 22 24 22 Z" fill="#D4AF37" opacity="0.9" />
                <circle cx="20" cy="20" r="3" fill="#D4AF37" />
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
                    <stop offset="0%" stopColor="#B26AD9" />
                    <stop offset="100%" stopColor="#7B2FBE" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div
                className={`text-lg leading-none transition-colors duration-300 font-bold ${
                  scrolled ? "text-gray-900" : "text-white"
                }`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Butterflies
              </div>
              <div
                className="text-xs tracking-widest uppercase leading-none mt-1 transition-colors duration-300"
                style={{ color: "#D4AF37", fontFamily: "'Jost', sans-serif", fontWeight: 600 }}
              >
                Boutique
              </div>
            </motion.div>
          </Link>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-full transition-all duration-300 hover:bg-purple-100/40 ${
                  scrolled ? "text-gray-800" : "text-white/90"
                }`}
              >
                <ShoppingBag size={22} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.div>
            </Link>

            {/* Account Button */}
            <Link
              to="/account"
              className="relative group"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-full transition-all duration-300 hover:bg-purple-100/40 ${
                  scrolled ? "text-gray-800" : "text-white/90"
                }`}
              >
                <User size={22} strokeWidth={1.5} />
              </motion.div>
            </Link>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X size={24} className={scrolled ? "text-gray-800" : "text-white"} />
              ) : (
                <Menu size={24} className={scrolled ? "text-gray-800" : "text-white"} />
              )}
            </motion.button>
          </div>
        </div>

        {/* Desktop Navigation - Centered Below Logo */}
        <motion.nav
          className="hidden lg:flex items-center justify-center gap-10 py-4 border-t border-gray-200/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {navLinks.map((link) => (
            <div key={link.label} className="relative group">
              <Link
                to={link.href}
                className={`text-sm tracking-wide font-medium transition-all duration-300 relative py-2 ${
                  scrolled ? "text-gray-800 hover:text-purple-600" : "text-white/90 hover:text-white"
                }`}
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-purple-600 to-purple-400"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </Link>

              {/* Dropdown Menu */}
              {link.sub && (
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 top-full hidden group-hover:block pt-3 z-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <motion.div
                    className="bg-white rounded-xl shadow-2xl p-2 min-w-56 border border-purple-100/50 backdrop-blur-sm"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.sub.map((sublink, idx) => (
                      <Link
                        key={sublink.label}
                        to={sublink.href}
                        className="block px-4 py-3 text-gray-700 hover:text-purple-700 hover:bg-purple-50/60 rounded-lg transition-all text-sm font-medium group/item"
                      >
                        <motion.div
                          className="flex items-center gap-2"
                          initial={{ x: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="text-purple-400 opacity-0 group-hover/item:opacity-100 transition-opacity">✦</span>
                          {sublink.label}
                        </motion.div>
                      </Link>
                    ))}
                  </motion.div>
                </motion.div>
              )}
            </div>
          ))}
        </motion.nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="absolute top-24 left-0 right-0 bg-white/95 backdrop-blur-lg shadow-xl z-40 lg:hidden border-t border-purple-100/30"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="p-6 space-y-4 max-w-md mx-auto">
              {navLinks.map((link) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    to={link.href}
                    className="block text-gray-800 hover:text-purple-600 font-semibold py-3 transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.sub && (
                    <motion.div
                      className="pl-6 space-y-3 mt-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {link.sub.map((sublink) => (
                        <Link
                          key={sublink.label}
                          to={sublink.href}
                          className="block text-sm text-gray-600 hover:text-purple-600 py-2 transition-colors font-medium"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sublink.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
