import React from 'react';

export default function FAQSection() {
    const FAQ_DATA = [
        { q: "How easy is it to migrate existing data?", a: "We provide dedicated migration support to move your leads, customer data, and existing trip content quickly and seamlessly, minimizing downtime." },
        { q: "Does the platform support multiple users and roles?", a: "Yes, our Pro and Enterprise plans include comprehensive User Management, allowing you to assign specific roles (Admin, Editor, Agent) and control access permissions." },
        { q: "Is the booking website fully customizable?", a: "Absolutely. You can customize themes, colors, layouts, and content using our intuitive drag-and-drop builder to match your brand identity." },
    ];

    return (
        <section id="faq" className="py-20 px-6 bg-white">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                    {FAQ_DATA.map((item, index) => (
                        <details key={index} className="p-4 rounded-xl border border-gray-200 cursor-pointer transition-shadow hover:shadow-sm">
                            <summary className="font-semibold text-lg text-gray-800 flex justify-between items-center pr-2">
                                {item.q}
                            </summary>
                            <p className="pt-3 text-gray-600">
                                {item.a}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}