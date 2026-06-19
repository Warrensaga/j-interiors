import { motion } from "motion/react";
import { Award, Compass, Truck, Users } from "lucide-react";

export default function EuropeanHeritage() {
  const statBlocks = [
    {
      id: "stat-1",
      val: "500+",
      label: "Pieces Imported",
      icon: Compass,
      desc: "Carefully shipped and quality-assured European models."
    },
    {
      id: "stat-2",
      val: "100%",
      label: "European Brands",
      icon: Award,
      desc: "Exclusively sourced from Italian, Polish, and French design studios."
    },
    {
      id: "stat-3",
      val: "Nairobi",
      label: "White-Glove Delivery",
      icon: Truck,
      desc: "Direct-to-home customized room staging and installation."
    },
    {
      id: "stat-4",
      val: "529+",
      label: "Happy Clients",
      icon: Users,
      desc: "Nairobi's elite homes, apartments in Kilimani, and villas in Runda."
    }
  ];

  return (
    <section id="heritage" className="py-24 md:py-32 bg-ivory relative overflow-hidden">
      {/* Decorative vertical divider line */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-charcoal/5 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column (Content & Philosophy) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col space-y-8"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-gold" />
              <span className="font-mono text-gold text-xs uppercase tracking-[0.25em] font-semibold">
                European Origin & Quality
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-[1.12]">
              Crafted in Europe.<br />
              <span className="font-display text-gold italic font-medium">Curated for Nairobi.</span>
            </h2>

            <div className="space-y-6 font-sans text-charcoal/80 leading-relaxed max-w-xl text-base font-light">
              <p>
                At J. Hermés Interiors, we bridge the gap between continental sophistication and the rich aesthetics of high-end Kenyan living. Every sofa cluster, bedroom master suite, and custom sintered dining top in our catalog is imported directly from premium European mills and manufacturers.
              </p>
              <p>
                We inspect material density, timber moisture level, and stitching tolerances on-site in Europe so that each piece delivered to Police Station Road, or directly to your door, will remain an heir-loom centerpiece for decades.
              </p>
              <p className="font-semibold text-charcoal flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold" />
                Uncompromising standard. Exceptional global design.
              </p>
            </div>
          </motion.div>

          {/* Right Column (2x2 Stat Blocks) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {statBlocks.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-150px" }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                  className="bg-cream/40 p-8 border border-charcoal/5 hover:border-gold/30 hover:bg-cream/80 transition-all duration-300 shadow-sm relative group"
                >
                  <div className="absolute top-4 right-4 text-charcoal/[0.03] group-hover:text-gold/[0.08] transition-colors">
                    <StatIcon size={54} />
                  </div>
                  
                  <div className="p-2 w-fit bg-gold/10 text-gold mb-6 group-hover:bg-gold group-hover:text-charcoal transition-all duration-300">
                    <StatIcon size={20} />
                  </div>

                  <p className="font-display text-3xl md:text-4xl font-semibold text-charcoal group-hover text-gold tracking-tight mb-2">
                    {stat.val}
                  </p>
                  
                  <p className="font-mono text-[10px] text-charcoal/40 uppercase tracking-widest font-bold mb-3">
                    {stat.label}
                  </p>

                  <p className="font-sans text-xs text-charcoal/60 leading-relaxed font-light">
                    {stat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
