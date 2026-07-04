/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Users, Clock, MessageSquare, ShieldCheck, Mail, Phone, User, Compass, Sparkles } from "lucide-react";
import SectionLayout from "../layout/SectionLayout";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";

interface TimeSlot {
  time: string;
  available: boolean;
}

export const Reservations: React.FC = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    guests: 2,
    date: "",
    time: "",
    specialRequests: "",
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  // Mapped luxury dining hours slots
  const timeSlots: TimeSlot[] = [
    { time: "5:00 PM", available: true },
    { time: "5:30 PM", available: true },
    { time: "6:00 PM", available: false },
    { time: "6:30 PM", available: true },
    { time: "7:00 PM", available: true },
    { time: "7:30 PM", available: false },
    { time: "8:00 PM", available: true },
    { time: "8:30 PM", available: true },
    { time: "9:00 PM", available: true },
    { time: "9:30 PM", available: true },
  ];

  // Client-side validation logic
  const validateForm = (): boolean => {
    const tempErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = "Full name is required to hold your table.";
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = "Please enter a valid full name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email address is required for confirmations.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please provide a valid email format.";
    }

    const phoneRegex = /^[\d\s()+-]{7,20}$/;
    if (!formData.phone) {
      tempErrors.phone = "Phone number is required for reservations.";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Please enter a valid contact number.";
    }

    if (!formData.date) {
      tempErrors.date = "Please select your preferred seating date.";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.date = "Reservations cannot be set in the past.";
      }
    }

    if (!formData.time) {
      tempErrors.time = "Please pick a preferred dining slot.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API booking delay with smooth transitions
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Smoothly clear errors once typing/correcting
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <SectionLayout
      id="reservations"
      badge="The Portal"
      title="Reserve a Table"
      subtitle="Secure your seating beneath the white oak rafters. Walk-ins are curated based on nightly openings."
      centered={true}
    >
      <div className="max-w-6xl mx-auto relative">
        {/* Subtle decorative background gradient circles for premium glowing depth */}
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-72 h-72 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="reservation-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                
                {/* Left Side: Premium Reservation Glassmorphism Form */}
                <GlassCard 
                  hasHoverEffect={false} 
                  className="lg:col-span-7 p-8 sm:p-10 border border-brand-gold/15 bg-brand-black/45 backdrop-blur-xl relative"
                >
                  <h3 className="font-serif text-2xl text-brand-cream font-light mb-8 tracking-wide flex items-center gap-2">
                    <Compass className="w-5 h-5 text-brand-gold" />
                    Secure Your Seating
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Full Name field */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-brand-gold/80" />
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g., Katherine Bell"
                        className={`w-full bg-brand-charcoal text-brand-cream border ${
                          errors.name ? "border-red-500/50 focus:border-red-500" : "border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                        } px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans placeholder-brand-text/30`}
                      />
                      {errors.name && (
                        <span className="text-[10px] text-red-400 font-sans tracking-wide mt-1">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email address */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-brand-gold/80" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g., katherine@bell.com"
                        className={`w-full bg-brand-charcoal text-brand-cream border ${
                          errors.email ? "border-red-500/50 focus:border-red-500" : "border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                        } px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans placeholder-brand-text/30`}
                      />
                      {errors.email && (
                        <span className="text-[10px] text-red-400 font-sans tracking-wide mt-1">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-brand-gold/80" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g., (970) 367-7051"
                        className={`w-full bg-brand-charcoal text-brand-cream border ${
                          errors.phone ? "border-red-500/50 focus:border-red-500" : "border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                        } px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans placeholder-brand-text/30`}
                      />
                      {errors.phone && (
                        <span className="text-[10px] text-red-400 font-sans tracking-wide mt-1">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Guest Count */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-brand-gold/80" />
                        Number of Guests *
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-brand-charcoal text-brand-cream border border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30 px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans appearance-none"
                      >
                        {[...Array(8)].map((_, i) => (
                          <option key={i} value={i + 1} className="bg-brand-charcoal text-brand-cream">
                            {i + 1} {i === 0 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date select */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-brand-gold/80" />
                        Seating Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className={`w-full bg-brand-charcoal text-brand-cream border ${
                          errors.date ? "border-red-500/50 focus:border-red-500" : "border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                        } px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans`}
                      />
                      {errors.date && (
                        <span className="text-[10px] text-red-400 font-sans tracking-wide mt-1">
                          {errors.date}
                        </span>
                      )}
                    </div>

                    {/* Time select */}
                    <div className="flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-brand-gold/80" />
                        Preferred Time *
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className={`w-full bg-brand-charcoal text-brand-cream border ${
                          errors.time ? "border-red-500/50 focus:border-red-500" : "border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30"
                        } px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans appearance-none`}
                      >
                        <option value="" className="text-brand-text/40">Select a slot</option>
                        {timeSlots.map((slot) => (
                          <option
                            key={slot.time}
                            value={slot.time}
                            disabled={!slot.available}
                            className={`bg-brand-charcoal ${slot.available ? "text-brand-cream" : "text-brand-text/30"}`}
                          >
                            {slot.time} {!slot.available && "(Fully Booked)"}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <span className="text-[10px] text-red-400 font-sans tracking-wide mt-1">
                          {errors.time}
                        </span>
                      )}
                    </div>

                    {/* Special requests comments */}
                    <div className="sm:col-span-2 flex flex-col gap-2">
                      <label className="font-button text-[10px] uppercase tracking-wider text-brand-gold flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-brand-gold/80" />
                        Special Requests (Dietary, Anniversary, etc.)
                      </label>
                      <textarea
                        name="specialRequests"
                        rows={3}
                        value={formData.specialRequests}
                        onChange={handleChange}
                        placeholder="Let us know of any dietary restrictions, allergies, or specific table preferences..."
                        className="w-full bg-brand-charcoal text-brand-cream border border-brand-gold/10 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold/30 px-4 py-3 text-sm rounded-none focus:outline-none transition-all duration-300 font-sans resize-none placeholder-brand-text/30"
                      />
                    </div>
                  </div>

                  <Button
                    variant="gold"
                    type="submit"
                    className="w-full mt-8 uppercase tracking-widest text-xs py-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Securing Table..." : "Reserve Table"}
                  </Button>
                </GlassCard>

                {/* Right Side: Elegant Restaurant Illustration & Curated Information */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-8 h-full">
                  <div className="relative aspect-[4/3] lg:aspect-square w-full overflow-hidden border border-brand-gold/15 group flex-grow">
                    {/* Parallax Dining Area Image representing the restaurant illustration */}
                    <img
                      src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
                      alt="Ember & Oak Candlelit Dining Room"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      width={600}
                      height={600}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent opacity-85" />
                    
                    {/* Overlaid details cards */}
                    <div className="absolute bottom-6 left-6 right-6 z-10 space-y-4">
                      <span className="font-button text-[9px] uppercase tracking-widest text-brand-gold flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-brand-gold" />
                        The Dining Hall Experience
                      </span>
                      <h4 className="font-serif text-2xl text-brand-cream font-light leading-snug">
                        Where crackling oakwood fire meets contemporary luxury.
                      </h4>
                      <p className="text-brand-text/80 font-sans text-xs leading-relaxed font-light">
                        Every reservation grants a 2-hour culinary journey with front-row exposure to our hearth.
                      </p>
                    </div>
                  </div>

                  {/* Informative guidelines at the footer of the illustration column */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="glass-panel p-5 border border-brand-gold/10">
                      <h5 className="font-serif text-sm text-brand-cream font-medium mb-1.5">
                        Seating Hold
                      </h5>
                      <p className="text-brand-text/70 font-sans text-[11px] leading-relaxed font-light">
                        Tables are reserved strictly for 15 minutes past the slotted period.
                      </p>
                    </div>

                    <div className="glass-panel p-5 border border-brand-gold/10">
                      <h5 className="font-serif text-sm text-brand-cream font-medium mb-1.5">
                        Private Dinings
                      </h5>
                      <p className="text-brand-text/70 font-sans text-[11px] leading-relaxed font-light">
                        For events exceeding 8 guests, dial our curator at{" "}
                        <span className="text-brand-gold font-medium font-mono">(970) 367-7051</span>.
                      </p>
                    </div>
                  </div>
                </div>

              </form>
            </motion.div>
          ) : (
            // Success State with beautiful animations
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <GlassCard hasHoverEffect={false} className="max-w-xl mx-auto border-brand-accent-green/30 p-10 sm:p-12 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-accent-green/10 border border-brand-accent-green/30 flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8 text-brand-accent-green" />
                </div>

                <h3 className="font-serif text-3xl text-brand-cream font-light mb-4">
                  Reservation Secured
                </h3>

                <p className="text-brand-text font-sans text-sm leading-relaxed font-light mb-8 max-w-sm">
                  Thank you, <span className="text-brand-cream font-medium">{formData.name}</span>. A confirmation code and culinary itinerary have been dispatched to <span className="text-brand-cream font-medium">{formData.email}</span>.
                </p>

                <div className="border border-brand-charcoal p-4 bg-brand-black/40 w-full text-left space-y-3 font-sans text-xs">
                  <div className="flex justify-between border-b border-brand-charcoal/40 pb-2">
                    <span className="text-brand-text/60">Guests:</span>
                    <span className="text-brand-cream font-medium">{formData.guests} Guests</span>
                  </div>
                  <div className="flex justify-between border-b border-brand-charcoal/40 pb-2">
                    <span className="text-brand-text/60">Date:</span>
                    <span className="text-brand-cream font-medium">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-text/60">Time:</span>
                    <span className="text-brand-cream font-medium">{formData.time}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="mt-8 w-full"
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      guests: 2,
                      date: "",
                      time: "",
                      specialRequests: "",
                    });
                  }}
                >
                  Book Another Table
                </Button>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionLayout>
  );
};

export default Reservations;
