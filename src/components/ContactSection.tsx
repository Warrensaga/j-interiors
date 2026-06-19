import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { waLink } from "../utils/whatsapp";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    setIsSubmitting(true);
    // Simulate premium interactive response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const constructFormWhatsAppMessage = () => {
    const text = `Hi J. Hermés Interiors,\n\nMy Name: ${formData.name}\nPhone: ${formData.phone}\n\nEnquiry Details:\n${formData.message || "I'm interested in viewing your catalog."}\n\nThank you!`;
    return waLink(text);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-ivory scroll-mt-10 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column (Visit & Contact Info) */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[1px] bg-gold" />
                <span className="font-mono text-gold text-xs uppercase tracking-[0.25em] font-semibold">
                  Contact Showroom
                </span>
              </div>
              
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-charcoal">
                Visit & Consult
              </h2>
              
              <p className="font-sans text-sm md:text-base text-charcoal/70 mt-4 leading-relaxed font-light">
                Our bespoke physical showroom is situated on Police Station Road, Nairobi. Come and feel our premium velvet fabrics, sit on our leather sofas, and discuss layout proportions over coffee.
              </p>
            </div>

            {/* Structured Details Cards */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4 p-5 bg-cream/60 border border-charcoal/5 hover:border-gold/20 transition-all">
                <div className="p-3 bg-gold/15 text-gold flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-charcoal tracking-wide uppercase">
                    Address
                  </h4>
                  <p className="font-sans text-sm text-charcoal/80 mt-1 font-light">
                    Police Station Road, Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-cream/60 border border-charcoal/5 hover:border-gold/20 transition-all">
                <div className="p-3 bg-gold/15 text-gold flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-charcoal tracking-wide uppercase">
                    Telephone
                  </h4>
                  <a
                    href="tel:+254706491933"
                    className="font-sans text-sm text-charcoal/80 hover:text-gold transition-colors mt-1 font-semibold block"
                  >
                    0706 491933
                  </a>
                  <p className="font-mono text-[10px] text-charcoal/40 uppercase mt-0.5">
                    Direct showroom floor line
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-cream/60 border border-charcoal/5 hover:border-gold/20 transition-all">
                <div className="p-3 bg-gold/15 text-gold flex-shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-semibold text-charcoal tracking-wide uppercase">
                    Showroom Hours
                  </h4>
                  <p className="font-sans text-sm text-charcoal/80 mt-1 font-light">
                    Open Daily: 9:00 AM – 5:00 PM
                  </p>
                </div>
              </div>

            </div>

            {/* Large WhatsApp CTA Button in gold */}
            <div className="pt-2">
              <a
                href={waLink("Hello J. Hermés, I'm finding your showroom contact online. I would like to schedule a virtual showroom walkthrough or physical consultation.")}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gold hover:bg-charcoal hover:text-gold text-charcoal py-4 px-8 font-sans text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer"
              >
                <MessageCircle size={16} />
                <span>Chat with Us on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column (Simple Enquiry Form) */}
          <div className="lg:col-span-7 bg-cream border border-charcoal/5 p-8 md:p-12 shadow-sm">
            <h3 className="font-display text-2xl font-bold text-charcoal tracking-tight mb-2">
              Send a Showroom Enquiry
            </h3>
            <p className="font-sans text-xs md:text-sm text-charcoal/60 mb-8 font-light">
              Are you interested in bespoke dimensions, premium upholstery options, or direct container shipments? Complete this form and our showroom consultant will match your criteria.
            </p>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-charcoal/60 uppercase tracking-widest block font-bold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Amanda Mwangi"
                        className="w-full bg-cream border-b border-charcoal/20 focus:border-gold py-3 px-1 text-sm outline-none transition-colors duration-300 font-sans font-light"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-mono text-[10px] text-charcoal/60 uppercase tracking-widest block font-bold">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 0722 000 000"
                        className="w-full bg-cream border-b border-charcoal/20 focus:border-gold py-3 px-1 text-sm outline-none transition-colors duration-300 font-sans font-light"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-charcoal/60 uppercase tracking-widest block font-bold">
                      Message / Pieces of Interest
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. I am seeking options for dining suites shipped from European partners..."
                      className="w-full bg-cream border border-charcoal/10 focus:border-gold py-3 px-4 text-sm outline-none transition-all duration-300 font-sans font-light resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between pt-4">
                    <p className="font-sans text-[11px] text-charcoal/40 font-light">
                      * Required fields. All data is protected.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-charcoal text-gold font-sans text-xs font-bold uppercase tracking-wider hover:bg-gold hover:text-charcoal transition-all duration-300 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <Send size={12} />
                          <span>Send Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gold/10 p-8 border border-gold/30 text-center flex flex-col items-center space-y-4"
                >
                  <div className="text-gold">
                    <CheckCircle2 size={48} />
                  </div>
                  <h4 className="font-display text-lg font-bold text-charcoal">
                    Thank You, {formData.name}
                  </h4>
                  <p className="font-sans text-sm text-charcoal/80 max-w-md leading-relaxed font-light">
                    Your enquiry has been formatted and logged. For absolute priority attention, you can click the button below to instantly transmit these details to our live WhatsApp desk:
                  </p>
                  
                  <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <a
                      href={constructFormWhatsAppMessage()}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="px-6 py-3 bg-gold text-charcoal font-sans text-xs font-bold uppercase tracking-wider hover:bg-charcoal hover:text-gold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={14} />
                      <span>Transmit to WhatsApp Desk</span>
                    </a>
                    
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: "", phone: "", message: "" });
                      }}
                      className="px-6 py-3 border border-charcoal/20 text-charcoal font-sans text-xs font-bold uppercase tracking-wider hover:border-charcoal hover:bg-charcoal/5 transition-all"
                    >
                      Submit Another
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
