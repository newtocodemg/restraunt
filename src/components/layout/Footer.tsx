/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, ArrowRight, Instagram, Facebook, Twitter, Sparkles, Send, MapPin, Phone, Mail } from "lucide-react";
import Button from "../ui/Button";

export const Footer: React.FC = () => {
  const currentYear = 2026;
  const [email, setEmail] = React.useState("");
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setEmail("");
    }, 1200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  const quickLinks = [
    { label: "Our Story", href: "#why-choose-us" },
    { label: "Signature Dishes", href: "#menu" },
    { label: "Meet the Chef", href: "#chef" },
    { label: "Gallery", href: "#gallery" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Reserve Table", href: "#reservations" },
    { label: "Contact Us", href: "#contact" },
  ];

  const menuLinks = [
    { label: "Woodfire Pizzas", href: "#menu" },
    { label: "Handcrafted Pastas", href: "#menu" },
    { label: "Prime Aged Steaks", href: "#menu" },
    { label: "Artisanal Desserts", href: "#menu" },
    { label: "Sommelier Wines", href: "#menu" },
  ];

  return (
    <footer className="bg-brand-black border-t border-brand-charcoal pt-24 pb-12 relative overflow-hidden">
      {/* Decorative premium gold light wash background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-brand-gold/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Main 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-brand-charcoal">
          
          {/* Column 1: Restaurant Info (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-[0.2em] text-brand-cream">
                EMBER & OAK
              </span>
              <span className="font-sans text-[8px] tracking-[0.4em] text-brand-gold uppercase mt-1">
                Fine Dining • Woodfired
              </span>
            </div>
            
            <p className="text-brand-text/80 font-sans text-sm font-light leading-relaxed">
              An award-winning epicurean sanctuary in Steamboat Springs, CO. Curating rare sensory journeys in fire, mountain oak, and seasonal bounty.
            </p>

            <div className="space-y-3 font-sans text-xs text-brand-text/70 font-light">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                <span>100 9th St, Steamboat Springs, CO 80487</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                <span>(970) 367-7051</span>
              </div>
            </div>

            {/* Premium Animated Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 flex items-center justify-center border border-brand-gold/15 bg-brand-charcoal/40 text-brand-gold hover:text-brand-black hover:bg-brand-gold hover:border-brand-gold transition-colors duration-300 rounded-none cursor-pointer"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="font-button text-xs uppercase tracking-[0.15em] text-brand-gold">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3.5 font-sans text-sm font-light">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-brand-text/75 hover:text-brand-gold transition-colors duration-300 relative group flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-gold scale-0 group-hover:scale-100 transition-transform duration-300 mr-2 rounded-none" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Menu Links (lg:col-span-2) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="font-button text-xs uppercase tracking-[0.15em] text-brand-gold">
              The Menu
            </h4>
            <ul className="flex flex-col gap-3.5 font-sans text-sm font-light">
              {menuLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-brand-text/75 hover:text-brand-gold transition-colors duration-300 relative group flex items-center"
                  >
                    <span className="w-1.5 h-1.5 bg-brand-gold scale-0 group-hover:scale-100 transition-transform duration-300 mr-2 rounded-none" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter Signup (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h4 className="font-button text-xs uppercase tracking-[0.15em] text-brand-gold">
              Culinary Gazette
            </h4>
            
            <p className="text-brand-text/80 font-sans text-sm font-light leading-relaxed">
              Subscribe to receive private vintner invitations, off-menu reservation codes, and seasonal hearth chronicles.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="subscribe-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-3.5"
                >
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email Address"
                      required
                      className="w-full bg-brand-charcoal text-brand-cream border border-brand-gold/10 hover:border-brand-gold/20 focus:border-brand-gold px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gold hover:text-brand-cream disabled:opacity-50 transition-colors duration-300 cursor-pointer"
                      aria-label="Submit newsletter subscription"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-brand-gold border-t-transparent animate-spin" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="p-4 border border-brand-gold/20 bg-brand-charcoal/30 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                  </div>
                  <div>
                    <h5 className="font-serif text-sm text-brand-cream font-medium">Joined the Ledger</h5>
                    <p className="text-[11px] text-brand-text/60 font-sans mt-0.5">Please check your email for the first invite.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Lower footer: Copyright and designed statements */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-1 font-sans text-xs text-brand-text/50 font-light">
            <span>© {currentYear} Ember & Oak. All Rights Reserved.</span>
            <span>
              Designed & Developed by{" "}
              <a
                href="https://github.com/newtocode"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-gold hover:text-brand-cream transition-colors font-mono hover:underline"
              >
                &lt;/&gt;newtocode
              </a>
            </span>
          </div>

          {/* Premium Back-to-Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2.5 font-button text-[10px] uppercase tracking-widest text-brand-gold hover:text-brand-cream border border-brand-gold/15 bg-brand-charcoal/30 hover:bg-brand-gold/5 px-4 py-2.5 transition-all duration-300 cursor-pointer focus:outline-none"
            aria-label="Scroll back to top"
          >
            Back To Top
            <ArrowUp className="w-3.5 h-3.5 group-hover:animate-bounce" />
          </motion.button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
