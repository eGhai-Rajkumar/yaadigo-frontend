import React from 'react';
import { ArrowRight } from 'lucide-react';

// Custom YaadiGo Colors
const PRIMARY_GREEN = '#4CAF50';
const FOOTER_BG = '#1A202C'; // Dark charcoal

export default function ContactCTA() {
    return (
        <section id="contact" className="py-16 px-6" style={{ backgroundColor: FOOTER_BG }}>
            <div className="max-w-4xl mx-auto text-center p-8 rounded-xl">
                <h3 className="text-3xl font-extrabold text-white mb-4">
                    Ready to transform your travel business?
                </h3>
                <p className="text-gray-300 mb-8">
                    Book a free consultation today and see how YaadiGo can integrate into your workflow.
                </p>
                <a 
                    href="mailto:yaadigo@gmail.com"
                    className="inline-flex items-center px-10 py-4 rounded-full font-bold text-lg text-white transition-transform transform hover:scale-[1.05] shadow-xl"
                    style={{ backgroundColor: PRIMARY_GREEN, boxShadow: `0 4px 15px rgba(76, 175, 80, 0.4)` }}
                >
                    Book a Free Demo <ArrowRight className="w-5 h-5 ml-2" />
                </a>
            </div>
        </section>
    );
}