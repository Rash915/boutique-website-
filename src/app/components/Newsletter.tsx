import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Sparkles } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #FFFCF9 0%, #FFF8F3 50%, #FFFBF7 100%)" }}
    >
      {/* Traditional Pattern Background */}
      <div
        className="absolute inset-0 opacity-4 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23D4AF37' stroke-width='0.5' fill='none'%3E%3Ccircle cx='40' cy='40' r='30'/%3E%3Ccircle cx='40' cy='40' r='20'/%3E%3Ccircle cx='40' cy='40' r='10'/%3E%3Cpath d='M 10 40 L 70 40 M 40 10 L 40 70'/%3E%3Cpath d='M 20 20 L 60 60 M 60 20 L 20 60'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "80px 80px",
          backgroundRepeat: "repeat",
        }}
      />
      {/* Elegant decorative elements */}
      <div className="absolute top-0 left-20 w-80 h-80 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #B26AD9, transparent)", filter: "blur(80px)" }}
      />
      <div className="absolute bottom-0 right-20 w-96 h-96 rounded-full opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(circle, #D4AF37, transparent)", filter: "blur(100px)" }}
      />
      
      {/* Subtle accent line */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #B26AD9, transparent)" }}
      />

      <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-14 h-14 rounded-full border-2 flex items-center justify-center mx-auto mb-6"
            style={{ borderColor: "#B26AD9", background: "rgba(178,106,217,0.05)" }}
          >
            <Mail size={24} style={{ color: "#B26AD9" }} />
          </div>

          <h2 className="mb-4" style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontWeight: 400, 
            fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
            color: "#1A0A2E"
          }}>
            Stay Updated With Our{" "}
            <span style={{ color: "#B26AD9" }}>Latest Collections</span>
          </h2>
          <p className="mb-10 max-w-md mx-auto" style={{ 
            fontFamily: "'Jost', sans-serif", 
            fontWeight: 300,
            color: "#6B5B75",
            fontSize: "1.05rem",
            lineHeight: "1.8"
          }}>
            Subscribe to receive exclusive previews, special offers, and style inspiration from our premium ethnic fashion collections.
          </p>

          {subscribed ? (
            <motion.div
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full"
              style={{
                background: "linear-gradient(135deg, rgba(178,106,217,0.1), rgba(212,175,55,0.1))",
                border: "1px solid rgba(178,106,217,0.2)"
              }}
              initial={{ scale: 0.8 }} animate={{ scale: 1 }}
            >
              <Sparkles size={18} style={{ color: "#B26AD9" }} />
              <span style={{ 
                color: "#6B5B75",
                fontFamily: "'Jost', sans-serif", 
                fontWeight: 500 
              }}>
                Thank you! Check your email for exclusive offers. ✨
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 px-6 py-4 rounded-lg outline-none text-[#1A0A2E] placeholder:text-[#8B7FA3]"
                style={{ 
                  fontFamily: "'Jost', sans-serif", 
                  background: "white",
                  border: "1px solid #E8DFF0",
                  boxShadow: "0 4px 20px rgba(178,106,217,0.08)"
                }}
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-lg text-sm tracking-widest uppercase transition-all duration-300 font-medium flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #B26AD9, #7B2FBE)",
                  color: "white",
                  fontFamily: "'Jost', sans-serif",
                  boxShadow: "0 8px 30px rgba(178,106,217,0.3)",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLButtonElement).style.boxShadow = "0 12px 40px rgba(178,106,217,0.4)";
                  (e.target as HTMLButtonElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLButtonElement).style.boxShadow = "0 8px 30px rgba(178,106,217,0.3)";
                  (e.target as HTMLButtonElement).style.transform = "translateY(0)";
                }}
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-sm mt-6" style={{ 
            fontFamily: "'Jost', sans-serif",
            color: "#8B7FA3"
          }}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
