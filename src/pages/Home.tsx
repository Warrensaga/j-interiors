import { motion } from "motion/react";
import Hero from "../components/Hero";
import CollectionsGrid from "../components/CollectionsGrid";
import EuropeanHeritage from "../components/EuropeanHeritage";
import FeaturedPieces from "../components/FeaturedPieces";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="overflow-hidden"
    >
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Collections Grid */}
      <CollectionsGrid />

      {/* 3. European Heritage / Brand Story */}
      <EuropeanHeritage />

      {/* 4. Featured Standouts */}
      <FeaturedPieces />

      {/* 5. Why Choose J. Hermés */}
      <WhyChooseUs />

      {/* 6. Testimonials */}
      <Testimonials />

      {/* 7. Contact Info & Enquiry Form */}
      <ContactSection />
    </motion.div>
  );
}
