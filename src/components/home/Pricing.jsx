import React from 'react';
import { Check } from 'lucide-react';

// Custom YaadiGo Colors
const PRIMARY_GREEN = '#4CAF50';
const ACCENT_RED = '#E53935';
const LIGHT_GREEN_BG = '#e8f5e9'; // Green 50

// UPDATED PRICING DATA
const CRM_PLAN_DATA = [
  {
    title: "Pro Agent Tier",
    price: "₹35,000/year",
    description: "Full tools for creation, management, and basic sales control.",
    features: [
      "Trip & Destination Management (CMS)", 
      "Lead Management & Tracking (Basic CRM)", 
      "User/Role Management (Up to 3 Agents)",
      "Basic Analytics & Reporting",
      "Unlimited Trip Packages",
    ],
    isHighlighted: false,
    buttonText: "Start Annual Plan",
  },
  {
    title: "Enterprise Agency Tier",
    price: "₹50,000/year",
    description: "Automation, Finance, and full CRM suite for scaling agencies.",
    features: [
      "Everything in Pro Tier", 
      "Quotation Builder (Multi-level forms)", 
      "Invoice Management (GST ready)", 
      "Booking Management & Status Tracking",
      "API Access & Custom Policy Templates",
      "Unlimited Users & Advanced Analytics",
    ],
    isHighlighted: true,
    buttonText: "Go Enterprise",
  },
  {
    title: "Custom Solution",
    price: "Contact Us",
    description: "White-labeling, custom development, and dedicated infrastructure.",
    features: [
      "Everything in Enterprise Tier", 
      "Dedicated Account Manager", 
      "Custom Branding & White Label", 
      "24/7 Dedicated Support",
    ],
    isHighlighted: false,
    buttonText: "Request Demo",
  }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-gray-50 px-6">
            <h2 className="text-4xl font-extrabold text-center mb-4 text-gray-900">
                Simple & Transparent <span style={{ color: PRIMARY_GREEN }}>Pricing</span>
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
                Choose the plan that powers your travel business, whether you're solo or a large agency. Pricing is billed annually.
            </p>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                {CRM_PLAN_DATA.map((plan, index) => (
                    <div 
                    key={index} 
                    className={`relative p-8 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl 
                                hover:scale-[1.03] 
                                ${plan.isHighlighted 
                                    ? `border-4 border-red-500 bg-white shadow-3xl`
                                    : 'bg-white border hover:border-gray-300'}`
                    }
                    style={!plan.isHighlighted ? { transition: 'background-color 0.3s' } : {}}
                    onMouseEnter={e => { if (!plan.isHighlighted) e.currentTarget.style.backgroundColor = LIGHT_GREEN_BG; }}
                    onMouseLeave={e => { if (!plan.isHighlighted) e.currentTarget.style.backgroundColor = 'white'; }}
                    >
                    {plan.isHighlighted && (
                        <span 
                        className="absolute -top-3 right-5 px-4 py-1 text-xs font-bold text-white uppercase rounded-full tracking-wider shadow-md" 
                        style={{ backgroundColor: ACCENT_RED }}
                        >
                        Recommended
                        </span>
                    )}
                    
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{plan.title}</h3>
                    <p className="text-sm text-gray-500 mb-6 h-10">{plan.description}</p>
                    
                    <div className="text-4xl font-extrabold mb-8" style={{ color: PRIMARY_GREEN }}>
                        {plan.price}
                    </div>

                    <ul className="space-y-3 mb-10 text-gray-700">
                        {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                            {/* Checkmark color uses primary green */}
                            <Check className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: PRIMARY_GREEN }} /> 
                            <span className="text-sm">{feature}</span>
                        </li>
                        ))}
                    </ul>

                    <a 
                        href="#contact"
                        className={`w-full py-3 block text-center rounded-lg font-semibold transition-colors duration-300 
                                    transform hover:translate-y-[-2px] shadow-lg`}
                        style={{ 
                        backgroundColor: plan.isHighlighted ? ACCENT_RED : PRIMARY_GREEN,
                        color: 'white',
                        boxShadow: `0 4px 10px rgba(${plan.isHighlighted ? '229, 57, 53' : '76, 175, 80'}, 0.4)`,
                        }}
                    >
                        {plan.buttonText}
                    </a>
                    </div>
                ))}
            </div>
        </section>
    );
}