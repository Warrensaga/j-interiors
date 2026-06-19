import { motion } from "motion/react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { waLink } from "../utils/whatsapp";

interface Product {
  id: string;
  name: string;
  tag: string;
  material: string;
  price: string;
  image: string;
}

const FEATURED_PRODUCTS: Product[] = [
  {
    id: "verona-chesterfield",
    name: "The Verona Lounge Set",
    tag: "Italian Aniline Leather",
    material: "Italian Oak Framework · Full Grain",
    price: "Inquire for pricing",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bologna-travertine",
    name: "Bologna Travertine Table",
    tag: "Sintered Calacatta Marble",
    material: "Honed Roman Travertine Pedestals",
    price: "Inquire for pricing",
    image: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "milan-boucle",
    name: "Milan Bouclé Swivel Shell",
    tag: "Belgian Looped Yarn",
    material: "Brushed Brass Swivel Base Plate",
    price: "Inquire for pricing",
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "vienna-oak",
    name: "The Vienna Bedstead",
    tag: "Austrian White Oak",
    material: "Woven Cane Panels & Sturdy Slatwork",
    price: "Inquire for pricing",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80"
  }
];

export default function FeaturedPieces() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="featured" className="py-24 md:py-32 bg-charcoal text-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-gold text-xs uppercase tracking-[0.25em] font-semibold">
                Showroom Prototypes
              </span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-cream">
              Featured Pieces
            </h2>
            
            <p className="font-sans text-sm md:text-base text-ivory/60 mt-4 leading-relaxed font-light">
              Explore our current showcase floor standouts. Each masterwork demonstrates strict material discipline, certified durability standards, and refined posture support. Hand-verified and handloaded for security.
            </p>
          </div>

          <div className="mt-6 md:mt-0 font-mono text-xs text-gold flex items-center gap-2 group cursor-pointer border-b border-gold/20 pb-1 hover:border-gold transition-colors">
            <span>Swipe for all models on mobile</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Carousel / Grid implementation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex overflow-x-auto pb-8 scroll-smooth snap-x snap-mandatory gap-6 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-x-visible lg:pb-0"
        >
          {FEATURED_PRODUCTS.map((prod) => {
            const whatsappMessage = `Hi J. Hermés Interiors, I'm highly interested in "The ${prod.name}" featured on your website. Could you please share stock availability, timber/fabric options, and price delivered in Nairobi?`;
            
            return (
              <motion.div
                key={prod.id}
                variants={cardVariants}
                className="min-w-[85vw] sm:min-w-[45vw] lg:min-w-0 snap-align-start flex-shrink-0 group flex flex-col h-full bg-charcoal/40 border border-gold/15 p-4 hover:border-gold transition-all duration-300"
              >
                {/* Visual Image container with aspect ratio custom styling */}
                <div className="relative aspect-[4/5] bg-charcoal/60 overflow-hidden mb-6 border border-gold/5">
                  <div className="absolute inset-0 flex items-center justify-center bg-charcoal">
                    <span className="font-mono text-[9px] text-gold/25 tracking-widest uppercase">
                      J. HERMÉS CALE
                    </span>
                  </div>

                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Dark aesthetic layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent z-20" />
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3 bg-charcoal/80 border border-gold/30 px-3 py-1 z-30 font-mono text-[9px] uppercase tracking-widest text-gold text-bold">
                    {prod.tag}
                  </div>
                </div>

                {/* Text descriptor details */}
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-gold uppercase tracking-widest font-bold">
                      {prod.material}
                    </span>
                    <h3 className="font-display text-lg md:text-xl text-cream font-medium tracking-tight mt-1 mb-2 group-hover:text-gold transition-colors duration-300">
                      {prod.name}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-gold/15 mt-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-ivory/50">
                      {prod.price}
                    </span>
                    
                    <a
                      href={waLink(whatsappMessage)}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="font-sans text-xs font-semibold text-gold hover:text-cream flex items-center gap-1.5 transition-colors uppercase tracking-wider"
                    >
                      <MessageCircle size={14} />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
