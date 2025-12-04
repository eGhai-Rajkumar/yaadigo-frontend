import React from 'react';

const ASSETS = {
  hero: "https://placehold.co/1000x500/F0F8FF/4CAF50?text=THEME+SELECTOR+AND+CUSTOMIZATION+MOCKUP",
};

export default function Mockups() {
    return (
        <section className="py-20 px-6 text-center bg-white">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-extrabold mb-6 text-gray-900">
                    Create Your Tour Booking Website Instantly
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-10">
                    Use our drag-and-drop builder, select a theme, and launch your travel booking website in minutes.
                </p>

                <img
                    src={ASSETS.hero}
                    alt="Booking Site Builder UI showing theme selector"
                    className="max-w-5xl mx-auto rounded-xl shadow-2xl transition-all duration-500 hover:shadow-3xl"
                />
            </div>
        </section>
    );
}