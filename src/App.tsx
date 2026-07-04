/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import SignatureDishes from "./components/sections/SignatureDishes";
import ChefSection from "./components/sections/ChefSection";
import Gallery from "./components/sections/Gallery";
import Testimonials from "./components/sections/Testimonials";
import Reservations from "./components/sections/Reservations";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import { ToastProvider } from "./components/ui/Toast";

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-brand-black text-brand-text flex flex-col font-sans selection:bg-brand-gold selection:text-brand-black relative">
        {/* Decorative Luxury Blueprint Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none -z-10" />

        {/* Global Floating Navigation */}
        <Navbar />

        {/* Core Sections Stack */}
        <Hero />
        
        <WhyChooseUs />
        
        <SignatureDishes />
        
        <ChefSection />
        
        <Gallery />
        
        <Testimonials />
        
        <Reservations />
        
        <Contact />

        {/* Global Footer */}
        <Footer />
      </div>
    </ToastProvider>
  );
}
