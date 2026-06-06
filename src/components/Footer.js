import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { STORE_CONFIG } from '../data/storeData';

function Footer() {
  return (
    <footer className="bg-green-950 text-white py-12 px-5 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row 
      justify-between items-start gap-8">

        {/* STORE INFO */}
        <div>
          <h2 className="text-2xl font-extrabold mb-1">
            {STORE_CONFIG.name}
          </h2>
          <p className="text-green-400 font-bold text-sm mb-4">
            Shajapur ka Trusted Kirana Store
          </p>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-300 font-semibold">
              <MapPin size={16} className="text-orange-400 shrink-0" />
              {STORE_CONFIG.address}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300 font-semibold">
              <Clock size={16} className="text-orange-400 shrink-0" />
              {STORE_CONFIG.timing}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300 font-semibold">
              <Phone size={16} className="text-orange-400 shrink-0" />
              +91 99999 99999
            </div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-extrabold text-sm uppercase tracking-wider 
          text-gray-400 mb-4">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3">
            <a href="#rates" className="text-gray-300 hover:text-white 
            font-semibold text-sm transition-colors">
              📊 Bulk Rates
            </a>
            <a href="#clearance" className="text-gray-300 hover:text-white 
            font-semibold text-sm transition-colors">
              🚨 Bachat Bazaar
            </a>
            <a href="#categories" className="text-gray-300 hover:text-white 
            font-semibold text-sm transition-colors">
              🗂️ All Categories
            </a>
          </div>
        </div>

        {/* TAGLINE */}
        <div className="bg-green-900 rounded-2xl p-6 max-w-xs">
          <p className="text-white font-bold text-sm leading-relaxed">
            "Ghar baithe price check karo, WhatsApp pe order karo — 
            Sharnam Mart pe bharosa karo."
          </p>
          <p className="text-orange-400 font-extrabold text-xs mt-3 uppercase tracking-wider">
            Since 2010 • Shajapur, MP
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-green-900 
      text-center text-xs text-gray-500 font-semibold">
        © 2024 Sharnam Mart, Shajapur. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;