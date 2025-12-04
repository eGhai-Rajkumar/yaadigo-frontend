import React from 'react';
import { YaadiGoLogo } from './YaadiGoLogo';

const FOOTER_BG = '#1A202C'; // Dark charcoal

export default function Footer() {
  return (
    <footer className="py-16 px-6" style={{ backgroundColor: FOOTER_BG }}>
      <div className="max-w-7xl mx-auto text-white">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          <div className="col-span-2 md:col-span-2">
            <YaadiGoLogo size="3xl" />
            <p className="text-gray-400 mt-4 text-sm">
              YaadiGo is the all-in-one platform for travel agencies to manage their entire business, from sales to booking websites.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Product</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#features-trip" className="hover:text-white transition">CRM Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Policies</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact Sales</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} YaadiGo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}