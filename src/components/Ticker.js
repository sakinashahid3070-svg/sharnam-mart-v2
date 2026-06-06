import React from 'react';

function Ticker() {
  return (
    <div className="bg-orange-600 text-white py-2 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap">
        <span className="mx-8 font-bold text-sm">🔍 Ghar se price check karo</span>
        <span className="mx-8 font-bold text-sm">⚠️ Bachat Bazaar mein 70% OFF</span>
        <span className="mx-8 font-bold text-sm">📦 Bulk orders ke liye WhatsApp karo</span>
        <span className="mx-8 font-bold text-sm">🛒 Shajapur ka sabse bada kirana store</span>
        <span className="mx-8 font-bold text-sm">🔍 Ghar se price check karo</span>
        <span className="mx-8 font-bold text-sm">⚠️ Bachat Bazaar mein 70% OFF</span>
      </div>
    </div>
  );
}

export default Ticker;