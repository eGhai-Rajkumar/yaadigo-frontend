import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

// Custom YaadiGo Colors
const PRIMARY_GREEN = '#4CAF50';
const ACCENT_RED = '#E53935';

export default function CRMFeatures({ title, subtitle, features, imageUrl, isReversed, sectionId }) {
    // Updated image hint for this section
    const crmPipelineImage = "https://placehold.co/800x450/F0F8FF/E53935?text=LEAD+MANAGEMENT+PIPELINE+DASHBOARD";

    return (
        <section id={sectionId} className={`py-16 px-6 ${isReversed ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                
                {/* Image/Mockup Column */}
                <div className={`relative ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
                    <img 
                        src={crmPipelineImage} 
                        alt={`${title} Screenshot: Sales Pipeline Dashboard`} 
                        className="w-full rounded-xl shadow-2xl transition-all duration-500 hover:shadow-3xl"
                    />
                </div>

                {/* Text Content Column */}
                <div className={`text-left ${isReversed ? 'md:order-1' : 'md:order-2'}`}>
                    <h3 className="text-3xl font-bold mb-4 text-gray-900">{title}</h3>
                    <p className="text-lg text-gray-600 mb-6">{subtitle}</p>
                    
                    <ul className="space-y-3 text-gray-700">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                                <Check className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: PRIMARY_GREEN }} />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <button 
                        className="mt-8 px-6 py-3 rounded-lg font-semibold transition-transform hover:scale-[1.02] text-white"
                        style={{ backgroundColor: ACCENT_RED }}
                    >
                        Explore Feature <ArrowRight className="w-4 h-4 inline ml-1" />
                    </button>
                </div>
            </div>
        </section>
    );
}