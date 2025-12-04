import React from 'react';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import Hero from '../components/home/Hero';
import Pricing from '../components/home/Pricing';
import Mockups from '../components/home/Mockups';
import TripFeatures from '../components/home/TripFeatures';
import CRMFeatures from '../components/home/CRMFeatures';
import FAQSection from '../components/home/FAQSection'; 
import ContactCTA from '../components/home/ContactCTA'; 

// Dummy Assets (Paths for Placeholders)
const ASSETS = {
  trip: "https://placehold.co/800x450/F0F8FF/4CAF50?text=TRIP+BUILDER+MOCKUP",
  crm: "https://placehold.co/800x450/F0F8FF/E53935?text=CRM+DASHBOARD+MOCKUP",
};

export default function Home() {
  return (
    <div id="top" className="font-sans antialiased min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* Feature Showcase 1: Trip Building */}
        <TripFeatures
          sectionId="features-trip"
          title="Increase Your Sales with Dynamic Trip Features"
          subtitle="Create stunning, responsive trip pages, manage multi-day itineraries, and set up flexible pricing models (Fixed Departure or Custom)."
          features={["Customizable Trip Pages & Galleries", "Dynamic Pricing & Slot Management", "Multi-day Itineraries & Activity Selection", "SEO-Friendly URLs (SLUG) and Meta Tag Management"]}
          imageUrl={ASSETS.trip}
          isReversed={false}
        />
        
        {/* Feature Showcase 2: CRM Management */}
        <CRMFeatures
          sectionId="features-crm"
          title="Automate Lead Tracking & Management"
          subtitle="Track every inquiry, assign leads to agents, automate follow-ups, and visualize your sales pipeline to maximize conversion rates."
          features={["Lead Tracking & Status Dropdowns (New, Quoted, Booked)", "Agent Assignment & Follow-up Scheduling", "Quotation & Invoice Management Integration", "Activity Logs & Communication History"]}
          imageUrl={ASSETS.crm}
          isReversed={true}
        />
        
        <Mockups />

        <Pricing />
        
        <FAQSection />

        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}