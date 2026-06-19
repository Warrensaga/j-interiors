import { motion } from "motion/react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { waLink } from "../utils/whatsapp";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleScrollToCollections = () => {
    const el = document.getElementById("collections");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen bg-charcoal flex flex-col justify-center overflow-hidden pt-24"
    >
      {/* Decorative luxury architectural grid backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(#C9A84C_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/40" />
      
      {/* Large watermark background behind the headline */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 0.04, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="font-display text-[9vw] md:text-[11vw] font-bold text-center text-ivory tracking-[0.06em] leading-none uppercase select-none whitespace-nowrap"
        >
          EUROPEAN FURNITURE
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-16 w-full z-10 flex flex-col justify-center flex-grow">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-left"
        >
          {/* Subtle Accent Tag */}
          <motion.div 
            variants={itemVariants} 
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1px] bg-gold" />
            <span className="font-mono text-gold text-xs uppercase tracking-[0.3em] font-medium">
              EST. Nairobi, Kenya
            </span>
          </motion.div>

          {/* Luxury Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream tracking-tight leading-[1.08] mb-8"
          >
            Furniture That <br />
            <span className="italic text-gold font-medium font-display">Tells a European Story</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg md:text-xl text-ivory/80 max-w-2xl leading-relaxed mb-10 font-light"
          >
            Imported pieces. Timeless craftsmanship. Delivered to your Nairobi home. Experience European sophistication combined with luxurious Kenya living.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-5 items-stretch sm:items-center"
          >
            <button
              onClick={handleScrollToCollections}
              className="px-8 py-4 bg-gold text-charcoal font-sans text-xs font-bold uppercase tracking-widest hover:bg-ivory hover:text-charcoal transition-all duration-300 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Collections</span>
              <ArrowRight size={14} />
            </button>
            
            <a
              href={waLink("Hello, I am viewing the J. Hermés Interiors website and would like to ask a question regarding your European furniture collections.")}
              target="_blank"
              referrerPolicy="no-referrer"
              className="px-8 py-4 border border-gold/60 text-gold font-sans text-xs font-bold uppercase tracking-widest hover:border-gold hover:bg-gold hover:text-charcoal hover:shadow-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Infinite Scrolling Ticker Strip in Gold */}
      <div className="absolute bottom-0 left-0 right-0 w-full bg-gold py-4 overflow-hidden border-t border-gold/40 z-20">
        <div className="animate-ticker whitespace-nowrap flex items-center">
          {Array(8).fill("IMPORTED FROM EUROPE · PREMIUM CRAFTSMANSHIP · NAIROBI DELIVERY · BESPOKE PIECES · ").map((text, idx) => (
            <span key={idx} className="font-mono text-[10px] md:text-xs uppercase font-bold text-charcoal tracking-[0.25em] px-4 select-none">
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
