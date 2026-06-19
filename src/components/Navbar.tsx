import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { waLink } from "../utils/whatsapp";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Collections", href: "/#collections" },
    { name: "About Heritage", href: "/#heritage" },
    { name: "Featured Pieces", href: "/#featured" },
    { name: "Why Us", href: "/#why-choose-us" },
    { name: "Contact", href: "/#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("/#")) {
      const elementId = href.replace("/#", "");
      if (location.pathname === "/") {
        const element = document.getElementById(elementId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        navigate("/");
        // Give router a tiny moment to mount and scroll
        setTimeout(() => {
          const element = document.getElementById(elementId);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      }
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-charcoal/95 backdrop-blur-md py-4 border-b border-gold/15 shadow-xl" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Wordmark Logo */}
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-start group"
          >
            <span className="font-display text-2xl md:text-3xl font-semibold tracking-wide text-gold italic transition-all duration-300 group-hover:opacity-90">
              J. Hermés
            </span>
            <span className="font-mono text-[9px] translate-y-[-2px] text-ivory/60 tracking-[0.25em] uppercase font-light">
              Interiors · European Luxury
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="font-sans text-sm font-medium text-ivory/80 hover:text-gold transition-colors duration-300 relative py-1 group cursor-pointer"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Desktop Right Phone CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="tel:+254706491933"
              className="text-ivory/70 hover:text-gold text-xs font-mono flex items-center gap-1.5 transition-all"
            >
              <Phone size={13} className="text-gold" />
              <span>0706 491933</span>
            </a>
            <a
              href={waLink("Hello J. Hermés Interiors, I'm visiting your website and would love to enquire about your European collection.")}
              target="_blank"
              referrerPolicy="no-referrer"
              className="px-5 py-2.5 border border-gold font-sans text-xs font-semibold uppercase tracking-wider text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 bg-transparent rounded-none flex items-center gap-2"
            >
              <MessageCircle size={14} />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Mobile Right Icons & Hamburger */}
          <div className="flex lg:hidden items-center space-x-4">
            <a
              href={waLink("Hello J. Hermés Interiors, I would like to make an enquiry")}
              target="_blank"
              referrerPolicy="no-referrer"
              className="p-2 border border-gold/40 text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
              title="WhatsApp Chat"
            >
              <MessageCircle size={16} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-ivory hover:text-gold p-1 transition-colors outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Fullscreen Overlay Slide-Down Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-charcoal flex flex-col justify-between pt-28 pb-12 px-8"
          >
            {/* Background design accents */}
            <div className="absolute top-[20%] right-[-10%] text-[14vw] font-display text-ivory/[0.02] select-none font-bold uppercase pointer-events-none tracking-widest leading-none">
              HERMÉS
            </div>

            <div className="flex flex-col space-y-6 md:space-y-8 my-auto">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/60 mb-2">
                Showroom Directory
              </p>
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="font-display text-3xl md:text-4xl text-left text-ivory hover:text-gold transition-colors duration-300 py-1 font-medium tracking-tight flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-gold/40">0{idx + 1}</span>
                  <span>{link.name}</span>
                </motion.button>
              ))}
            </div>

            <div className="border-t border-gold/15 pt-8 flex flex-col space-y-6">
              <div className="flex flex-col space-y-1">
                <span className="font-mono text-[10px] uppercase text-ivory/40 tracking-wider">Showroom Address</span>
                <span className="font-sans text-sm text-ivory/80">Police Station Road, Nairobi</span>
                <span className="font-sans text-sm text-ivory/60">Open Daily · Closes 5 PM</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+254706491933"
                  className="w-full text-center py-3 border border-ivory/20 text-ivory text-xs font-semibold uppercase tracking-wider hover:border-gold hover:text-gold transition-all"
                >
                  Call Store: 0706 491933
                </a>
                <a
                  href={waLink("Hello, I would like to enquiry about European luxury furniture pieces.")}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="w-full text-center py-3 bg-gold text-charcoal text-xs font-semibold uppercase tracking-wider hover:bg-opacity-95 transition-all text-center flex items-center justify-center gap-2"
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
