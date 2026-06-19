import React, { useState } from "react";
import { motion } from "motion/react";
import { Sofa, Bed, Utensils, Briefcase, Sparkles, Sun, Eye } from "lucide-react";

interface CollectionItem {
  id: string;
  title: string;
  tag: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  itemsCount: string;
  description: string;
}

const COLLECTIONS: CollectionItem[] = [
  {
    id: "living-room",
    title: "Living Room Furniture",
    tag: "MILANO SOFAS & CLUSTERS",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    icon: Sofa,
    itemsCount: "25+ Pieces Available",
    description: "Imported luxury couches, modular sectionals, velvet armchairs, and golden accent tables."
  },
  {
    id: "bedroom",
    title: "Bedroom Sets",
    tag: "PARISIAN BOUDOIR LUXURY",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80",
    icon: Bed,
    itemsCount: "18+ Sets Available",
    description: "Solid oak king size beds, button-tufted headboards, bedside chests, and matching wardrobe units."
  },
  {
    id: "dining",
    title: "Dining Collections",
    tag: "ITALIAN MARBLE FEASTS",
    image: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=80",
    icon: Utensils,
    itemsCount: "14+ Direct Sets",
    description: "Sintered stone tables, premium leather upholstered chairs, and luxury credenzas for entertaining."
  },
  {
    id: "office-study",
    title: "Office & Study",
    tag: "EXECUTIVE SUITES",
    image: "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?auto=format&fit=crop&w=800&q=80",
    icon: Briefcase,
    itemsCount: "12+ Design Profiles",
    description: "Ergonomic leather chairs, executive mahogany desk setups, and sleek minimal Scandinavian bookshelves."
  },
  {
    id: "accent",
    title: "Accent Pieces",
    tag: "EUROPEAN CURIOS COUTURE",
    image: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&w=800&q=80",
    icon: Sparkles,
    itemsCount: "40+ Accessories",
    description: "Bevelled gold mirrors, sculptural console tables, ambient brass floor lighting, and art deco pedestals."
  },
  {
    id: "outdoor-terrace",
    title: "Outdoor & Terrace",
    tag: "MEDITERRANEAN VERANDAH",
    image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80",
    icon: Sun,
    itemsCount: "10+ Patio Suites",
    description: "Teak lounger sets, aluminum rust-free dining sets, and all-weather fiber couches built for Nairobi sun."
  }
];

export default function CollectionsGrid() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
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
    <section id="collections" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-6 h-[1px] bg-gold" />
            <span className="font-mono text-gold text-xs uppercase tracking-[0.2em] font-medium">
              Curated Spaces
            </span>
            <span className="w-6 h-[1px] bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-charcoal"
          >
            Our Collections
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm md:text-base text-charcoal/70 mt-4 leading-relaxed"
          >
            We bring the absolute pinnacle of European luxury design, manufacturing excellence, and premium craftsmanship directly to your residential and commercial layouts.
          </motion.p>
        </div>

        {/* Collections Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {COLLECTIONS.map((item) => {
            const IconComponent = item.icon;
            const isHovered = hoveredCard === item.id;

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="group relative flex flex-col justify-between overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{ contentVisibility: "auto" }}
              >
                {/* Visual Presentation Area: tall aspect ratio container */}
                <div className="relative aspect-[3/4] w-full bg-charcoal/10 overflow-hidden border border-gold/10 group-hover:border-gold/30 class-card-img transition-all duration-500">
                  {/* Backdrop Color & Fallback Icon */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-0 bg-charcoal/15">
                    <IconComponent className="w-16 h-16 text-gold/20 group-hover:text-gold/35 group-hover:scale-110 transition-all duration-500" />
                  </div>

                  {/* Real Stock Unsplash Image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover z-10 transition-all duration-700 ease-out group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                  />

                  {/* Premium Editorial Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-black/25 z-20 transition-opacity duration-300" />

                  {/* Top-Right Quick View Counter Tag */}
                  <div className="absolute top-4 right-4 bg-charcoal/80 backdrop-blur-md px-3 py-1.5 border border-gold/20 text-cream text-[10px] font-mono uppercase tracking-widest z-30 font-semibold">
                    {item.itemsCount}
                  </div>

                  {/* Bottom Content overlaid onto image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-30 flex flex-col justify-end">
                    <span className="font-mono text-[10px] text-gold tracking-widest uppercase mb-2 font-semibold">
                      {item.tag}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl text-cream font-medium tracking-tight mb-2 group-hover:text-gold transition-colors duration-300">
                      {item.title}
                    </h3>
                    
                    {/* Expandable description on hover */}
                    <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-500 ease-in-out">
                      <p className="font-sans text-xs text-white/80 leading-relaxed pt-2 border-t border-gold/20 mt-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Interactive: Hover Slid-in sliding Golden Bottom Line border as specified */}
                  <div
                    className="absolute bottom-0 left-0 h-[3px] bg-gold z-40 transition-all duration-500 ease-out"
                    style={{ width: isHovered ? "100%" : "0%" }}
                  />
                  
                  {/* Extra hover feedback lens icon */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold/90 text-charcoal rounded-full p-4.5 z-30 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 shadow-2xl flex items-center justify-center">
                    <Eye size={18} strokeWidth={2.5} />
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
