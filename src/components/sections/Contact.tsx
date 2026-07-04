/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Compass, ExternalLink, CalendarDays } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";

export const Contact: React.FC = () => {
  // Real coordinates and location for Ember & Oak in Steamboat Springs, CO
  const address = "100 9th St, Steamboat Springs, CO 80487";
  const phone = "(970) 367-7051";
  const email = "curator@emberandoak.com";

  // Google Maps embed URL for Ember & Oak
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3055.7720970634624!2d-106.83737522346747!3d40.48074907142918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87422533efee3d19%3A0xe54e601555513813!2sEmber%20%26%20Oak!5e0!3m2!1sen!2sus!4v1719910000000!5m2!1sen!2sus";

  const handleDirections = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Ember & Oak, Steamboat Springs, CO")}`, "_blank");
  };

  const handlePhoneCall = () => {
    window.location.href = `tel:${phone.replace(/\D/g, "")}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${email}`;
  };

  const scrollToReservations = () => {
    const el = document.getElementById("reservations");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SectionLayout
      id="contact"
      badge="The Embassy"
      title="Connect With Us"
      subtitle="Find us nestled in Steamboat Springs, or reach out to coordinate your next curated private dining experience."
      centered={true}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
        
        {/* Left Column: Styled Interactive Google Map Embed & Coordinates */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col h-full"
        >
          <div className="relative aspect-[4/3] sm:aspect-video lg:aspect-square w-full rounded-none border border-brand-gold/15 overflow-hidden group flex-grow min-h-[350px]">
            {/* Elegant dark theme overlay on map iframe via CSS filters */}
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter grayscale invert contrast-125 brightness-75 opacity-75 group-hover:opacity-95 group-hover:filter-none transition-all duration-700 ease-in-out"
              title="Google Map location of Ember & Oak"
            />
            
            {/* Dynamic UI details overlay over map */}
            <div className="absolute top-4 left-4 bg-brand-black/90 backdrop-blur-md border border-brand-gold/15 px-3 py-1.5 flex items-center gap-1.5 pointer-events-none select-none">
              <Compass className="w-3.5 h-3.5 text-brand-gold animate-spin-slow" />
              <span className="font-mono text-[9px] text-brand-cream uppercase tracking-widest">40.4807° N, 106.8374° W</span>
            </div>

            {/* Directions button overlay visible on hover */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-90 transition-all duration-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-serif text-lg text-brand-cream font-medium mb-1">Ember & Oak</h4>
                <p className="text-brand-text/70 font-sans text-xs font-light">{address}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDirections}
                className="shrink-0 flex items-center gap-1.5"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Restaurant Credentials and Details */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-between gap-8"
        >
          {/* Main Credentials details block */}
          <GlassCard hasHoverEffect={false} className="p-8 sm:p-10 border border-brand-gold/15 flex-grow flex flex-col justify-between">
            <div className="space-y-8">
              
              {/* Address details */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-serif text-base text-brand-cream font-medium tracking-wide mb-1">
                    The Gathering Ground
                  </h4>
                  <p className="text-brand-text font-sans text-sm leading-relaxed font-light">
                    {address}
                  </p>
                  <button
                    onClick={handleDirections}
                    className="text-brand-gold hover:text-brand-cream font-mono text-[11px] tracking-wide uppercase transition-colors duration-300 mt-2 flex items-center gap-1 focus:outline-none"
                  >
                    View Map Coordinates
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Contacts Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-brand-charcoal">
                
                {/* Phone contact */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-brand-cream font-medium tracking-wide mb-1">
                      Direct Dial
                    </h4>
                    <button
                      onClick={handlePhoneCall}
                      className="text-brand-text hover:text-brand-gold font-mono text-sm font-light transition-colors focus:outline-none text-left"
                    >
                      {phone}
                    </button>
                  </div>
                </div>

                {/* Email Contact */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-brand-cream font-medium tracking-wide mb-1">
                      Enquiries
                    </h4>
                    <button
                      onClick={handleEmail}
                      className="text-brand-text hover:text-brand-gold font-mono text-sm font-light transition-colors focus:outline-none text-left break-all"
                    >
                      {email}
                    </button>
                  </div>
                </div>

              </div>

              {/* Hours of seating */}
              <div className="flex items-start gap-4 pt-6 border-t border-brand-charcoal">
                <div className="w-10 h-10 rounded-full bg-brand-charcoal border border-brand-gold/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-gold" />
                </div>
                <div className="w-full">
                  <h4 className="font-serif text-base text-brand-cream font-medium tracking-wide mb-2">
                    Hours of Seating
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans font-light">
                    <div className="space-y-1">
                      <span className="text-brand-gold block font-mono uppercase text-[10px] tracking-wider">Dinner Service</span>
                      <p className="text-brand-text">Mon - Sun | 5:00 PM - 10:00 PM</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-brand-gold block font-mono uppercase text-[10px] tracking-wider">Lounge & Hearth</span>
                      <p className="text-brand-text">Mon - Sun | 4:00 PM - 11:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Action controls */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 pt-6 border-t border-brand-charcoal">
              <Button
                variant="gold"
                onClick={scrollToReservations}
                className="w-full sm:w-auto flex items-center gap-2 text-xs"
              >
                <CalendarDays className="w-4 h-4" />
                Reserve Table
              </Button>
              
              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-charcoal hover:bg-brand-gold hover:text-brand-black text-brand-gold border border-brand-gold/10 flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-brand-gold"
                  aria-label="Instagram Link"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-charcoal hover:bg-brand-gold hover:text-brand-black text-brand-gold border border-brand-gold/10 flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-brand-gold"
                  aria-label="Facebook Link"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

          </GlassCard>
        </motion.div>

      </div>
    </SectionLayout>
  );
};

export default Contact;
