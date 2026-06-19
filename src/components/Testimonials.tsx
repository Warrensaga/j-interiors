import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  furnishedSpace: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Dr. Amanda Mwangi",
    location: "Runda Villa",
    review: "I was looking for a very specific Italian marble dining layout and velvet seating cluster and could not find anything matching that standard in local stores. J. Hermés handled the entire importation process with high transparency. The delivered dining set is the center talk of our home. Exceptional white-glove setup too!",
    rating: 5,
    furnishedSpace: "Milano Stone Dining & Highback Chairs"
  },
  {
    id: "review-2",
    name: "Farhan & Leila Al-Husseini",
    location: "Karen Estate",
    review: "The quality of European woodwork is on total display here. We furnished our family lounge with their custom aniline leather modular sofa. It has a heavy, solid timber feel and the leather fragrance is beautiful. It was delivered straight to our Karen verandah. Their team knew exactly how to navigate placement.",
    rating: 5,
    furnishedSpace: "Verona Full-Leather Executive Cluster"
  },
  {
    id: "review-3",
    name: "Cynthia Chebet",
    location: "Kilimani Penthouse",
    review: "As an architect, I appreciate custom dimensions and tailored material specs. J. Hermés supplied the modern Belgian bouclé accent chairs and a low-slung master bedstead for my penthouse. The room has entered a new tier of design sophistication. They offer beautiful curated catalogs.",
    rating: 5,
    furnishedSpace: "Parisian Bouclé Accent Chair & Bed"
  }
];

export default function Testimonials() {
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
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-charcoal text-cream relative overflow-hidden">
      {/* Decorative large background quote mark */}
      <div className="absolute top-[10%] right-[10%] opacity-[0.02] text-cream select-none pointer-events-none">
        <Quote size={300} strokeWidth={1} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="font-mono text-gold text-xs uppercase tracking-[0.25em] font-semibold">
              Client Perspectives
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-cream">
            What Our Clients Say
          </h2>

          <p className="font-sans text-sm md:text-base text-ivory/60 mt-4 leading-relaxed font-light">
            Bringing elite imported European interior aesthetics to premier real estate layouts across Nairobi. Hear from our clients.
          </p>
        </div>

        {/* 3 Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              className="bg-[#151515]/60 border border-gold/10 p-8 md:p-10 flex flex-col justify-between hover:border-gold/30 transition-all duration-300 relative group"
            >
              {/* Gold quote symbol in each */}
              <div className="text-gold/20 mb-6 group-hover:text-gold/40 transition-colors">
                <Quote size={28} />
              </div>

              <div>
                {/* Five star rating symbols */}
                <div className="flex items-center gap-1 mb-6 text-gold">
                  {Array(test.rating).fill(null).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>

                <p className="font-sans text-sm text-ivory/80 leading-relaxed font-light mb-8 italic">
                  "{test.review}"
                </p>
              </div>

              <div className="pt-6 border-t border-gold/10 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-base font-semibold text-cream">
                    {test.name}
                  </h4>
                  <p className="font-mono text-[10px] text-gold uppercase tracking-wider mt-0.5">
                    {test.location}
                  </p>
                </div>

                <span className="font-sans text-[10px] text-ivory/40 uppercase tracking-widest text-right max-w-[100px] leading-tight">
                  {test.furnishedSpace}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
