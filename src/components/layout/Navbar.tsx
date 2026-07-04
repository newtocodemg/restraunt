/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Calendar, MapPin, Phone } from "lucide-react";
import { cn } from "../../lib/utils";
import Button from "../ui/Button";
import Breadcrumbs from "./Breadcrumbs";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reservations", href: "#reservations" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b",
          isScrolled
            ? "bg-brand-black/95 backdrop-blur-md py-4 border-brand-gold/10"
            : "bg-transparent py-6 border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Logo Brand Title */}
          <a href="#" className="flex flex-col select-none group">
            <span className="font-serif text-2xl tracking-[0.2em] text-brand-cream group-hover:text-brand-gold transition-colors duration-300">
              EMBER & OAK
            </span>
            <span className="font-sans text-[8px] tracking-[0.4em] text-brand-gold uppercase text-center mt-0.5">
              Fine Dining • woodfired
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-button text-xs uppercase tracking-[0.2em] text-brand-text hover:text-brand-gold transition-colors duration-300 relative py-1 group focus:outline-none focus:text-brand-gold focus:ring-1 focus:ring-brand-gold/30 rounded px-1"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Reservation Button */}
          <div className="hidden lg:flex items-center">
            <Button
              variant="gold"
              size="sm"
              onClick={() => {
                const el = document.getElementById("reservations");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Calendar className="w-3.5 h-3.5 text-brand-black" />
              Reserve a Table
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex lg:hidden text-brand-cream hover:text-brand-gold transition-colors p-2 -mr-2 cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Dynamic Breadcrumbs Bar */}
        <Breadcrumbs />
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-brand-black flex flex-col justify-between pt-28 pb-10 px-8 lg:hidden border-b border-brand-gold/10"
          >
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-gold/[0.03] rounded-full blur-3xl pointer-events-none" />

            {/* Nav Menu */}
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-serif text-3xl font-light text-brand-cream hover:text-brand-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            {/* Footer details within the Mobile Drawer */}
            <div className="flex flex-col gap-6 border-t border-brand-charcoal pt-8 relative z-10">
              <div className="flex items-center gap-3 text-brand-text text-sm">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                <span>100 9th St, Steamboat Springs, CO 80487</span>
              </div>
              <div className="flex items-center gap-3 text-brand-text text-sm">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>(970) 367-7051</span>
              </div>

              <Button
                variant="gold"
                className="w-full mt-2"
                onClick={() => {
                  setIsOpen(false);
                  const el = document.getElementById("reservations");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <Calendar className="w-4 h-4" />
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
