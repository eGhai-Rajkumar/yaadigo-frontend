import React from 'react';
import { ArrowRight } from 'lucide-react';

// Custom YaadiGo Colors
const PRIMARY_GREEN = '#4CAF50';
const ACCENT_RED = '#E53935';

// Dummy Assets
const ASSETS = {
  booking: "https://placehold.co/800x450/4CAF50/FFF?text=BOOKING+WEBSITE+MOCKUP",
};

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        
        {/* Left Content */}
        <div className="text-left md:pt-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
            The easiest way to <span style={{ color: PRIMARY_GREEN }}>build your booking website</span> & manage online booking.
          </h1>
          
          <p className="text-gray-600 mt-4 text-lg">
            YaadiGo provides a complete, cloud-based platform for travel agencies to manage leads, automate quoting, handle invoicing, and build stunning trip packages.
          </p>

          <a 
            href="#pricing" 
            className="mt-6 inline-flex items-center px-8 py-3 text-white rounded-lg text-lg font-semibold shadow-xl transition-all hover:bg-red-700"
            style={{ backgroundColor: ACCENT_RED }}
          >
            Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>

        {/* Right Mockup */}
        <div className="mt-8 md:mt-0 relative">
          <img
            src={ASSETS.booking}
            alt="Booking Website Mockup"
            className="w-full rounded-2xl shadow-2xl"
          />
          <div className="absolute top-0 right-0 p-2 text-xs font-bold text-white uppercase rounded-bl-lg rounded-tr-2xl" style={{ backgroundColor: PRIMARY_GREEN }}>
            Live Site
          </div>
        </div>
      </div>
    </section>
  );
}