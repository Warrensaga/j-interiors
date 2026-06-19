import { motion } from "motion/react";
import { Truck, Globe, Diamond } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      id: "why-1",
      icon: Truck,
      title: "Nairobi Delivery",
      description: "We deliver and install across Nairobi. Our trained white-glove transport team handles unpacking, placement, and pristine staging inside your living areas safely. Zero stress, full service."
    },
    {
      id: "why-2",
      icon: Globe,
      title: "European Sourcing",
      description: "Sourced directly from top European manufacturers. Avoid third-party markup channels. We secure priority allocations from Italian, French, Polish, and Dutch furniture creators."
    },
    {
      id: "why-3",
      icon: Diamond,
      title: "Premium Quality",
      description: "Solid hardwood structures, aniline leather hides, and fire-resistant upholstery fabrics. Each design profile is structural-weight tested to guarantee decades of functional use."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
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
    <section id="why-choose-us" className="py-24 md:py-32 bg-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-6 h-[1px] bg-gold" />
            <span className="font-mono text-gold text-xs uppercase tracking-[0.2em] font-semibold">
              The J. Hermés Standard
            </span>
            <span className="w-6 h-[1px] bg-gold" />
          </div>

          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-charcoal">
            Why Discerning Clients Choose Us
          </h2>
          
          <p className="font-sans text-sm md:text-base text-charcoal/70 mt-4 leading-relaxed font-light">
            Luxury lives in the details. From initial catalog consultations to inside-the-room setups, we manage the complete lifecycle of imports, custom brokerage, and transport.
          </p>
        </div>

        {/* 3-Column Features list */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
        >
          {points.map((point) => {
            const PointIcon = point.icon;
            return (
              <motion.div
                key={point.id}
                variants={itemVariants}
                className="flex flex-col items-center text-center p-8 border border-charcoal/5 hover:border-gold/25 bg-cream/50 hover:bg-white transition-all duration-300 shadow-sm rounded-none"
              >
                {/* Gold icon circle container */}
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center text-gold mb-8 hover:bg-gold hover:text-charcoal transition-all duration-300">
                  <PointIcon size={24} strokeWidth={1.8} />
                </div>

                <h3 className="font-display text-xl font-bold text-charcoal tracking-tight mb-4">
                  {point.title}
                </h3>

                <p className="font-sans text-sm text-charcoal/75 leading-relaxed font-light">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
