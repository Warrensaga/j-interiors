import { Link, useLocation, useNavigate } from "react-router-dom";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (id: string) => {
    if (location.pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <footer className="bg-charcoal text-cream relative border-t-2 border-gold pt-16 pb-8">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-gold/10">
          
          {/* Left Column (Brand info) */}
          <div className="md:col-span-5 space-y-4">
            <Link 
              to="/" 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex flex-col items-start"
            >
              <span className="font-display text-2xl md:text-3xl font-semibold text-gold italic tracking-wide">
                J. Hermés
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ivory/60">
                Interiors · European Luxury
              </span>
            </Link>
            
            <p className="font-sans text-xs text-ivory/60 max-w-sm leading-relaxed font-light">
              Importer of exquisite, high-end furniture clusters directly from European manufacturing capitals. Transforming elite residential and business settings in Nairobi with premium quality.
            </p>

            <div className="flex flex-col space-y-2 pt-2 text-xs text-ivory/70 font-sans">
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-gold" />
                <span>Police Station Road, Nairobi, Kenya</span>
              </span>
              <span className="flex items-center gap-2">
                <Phone size={12} className="text-gold" />
                <a href="tel:+254706491933" className="hover:text-gold transition-colors">0706 491933</a>
              </span>
              <span className="flex items-center gap-2">
                <Mail size={12} className="text-gold" />
                <a href="mailto:info@jhermesinteriors.com" className="hover:text-gold transition-colors">info@jhermesinteriors.com</a>
              </span>
            </div>
          </div>

          {/* Center Column (Directory quick links) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[10px] text-gold uppercase tracking-[0.25em] font-bold">
              Collections Directory
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 font-sans text-xs">
              <button 
                onClick={() => handleNavClick("collections")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Living Room
              </button>
              <button 
                onClick={() => handleNavClick("collections")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Bedroom Sets
              </button>
              <button 
                onClick={() => handleNavClick("collections")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Dining Rooms
              </button>
              <button 
                onClick={() => handleNavClick("collections")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Office Suites
              </button>
              <button 
                onClick={() => handleNavClick("featured")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Featured Pieces
              </button>
              <button 
                onClick={() => handleNavClick("heritage")} 
                className="text-left text-ivory/70 hover:text-gold transition-colors cursor-pointer"
              >
                Our Heritage
              </button>
            </div>
          </div>

          {/* Right Column (Social accounts / newsletter visual) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-[10px] text-gold uppercase tracking-[0.25em] font-bold">
              Discover Socials
            </h4>
            
            <p className="font-sans text-xs text-ivory/60 leading-relaxed font-light">
              We post our latest shipments, showroom arrivals, and styling inspiration daily. Join 529+ posts our community loves.
            </p>

            <div className="flex items-center space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 border border-gold/15 hover:border-gold hover:text-gold text-cream transition-all rounded-none"
                aria-label="Instagram Account"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 border border-gold/15 hover:border-gold hover:text-gold text-cream transition-all rounded-none"
                aria-label="Facebook Page"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-center sm:text-left gap-4">
          <p className="font-mono text-[9px] text-ivory/40 uppercase tracking-widest leading-relaxed">
            © 2026 J. Hermés Interiors · Police Station Road, Nairobi. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-ivory/40 font-mono text-[9px] uppercase tracking-widest">
            <span className="hover:text-gold transition-colors cursor-pointer">Privacy Profile</span>
            <span>·</span>
            <span className="hover:text-gold transition-colors cursor-pointer">Sourcing Terms</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
