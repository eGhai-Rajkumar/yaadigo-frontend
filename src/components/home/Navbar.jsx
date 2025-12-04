import React from 'react';
import { YaadiGoLogo } from './YaadiGoLogo';

// Custom YaadiGo Colors
const ACCENT_RED = '#E53935';

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center py-4 px-6 md:px-8 shadow-md bg-white fixed top-0 left-0 z-50">
      <a href="#top">
        <YaadiGoLogo size="3xl" />
      </a>

      <div className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#features-trip" className="hover:text-green-600 transition">Features</a>
        <a href="#pricing" className="hover:text-green-600 transition">Pricing</a>
        <a href="#faq" className="hover:text-green-600 transition">FAQ</a>
        <a href="#contact" className="hover:text-green-600 transition">Contact</a>
      </div>

      <a 
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white px-5 py-2 rounded-lg font-semibold shadow-md transition-all hover:shadow-lg hover:bg-red-700"
        style={{ backgroundColor: ACCENT_RED }}
      >
        Client Login
      </a>
    </nav>
  );
}