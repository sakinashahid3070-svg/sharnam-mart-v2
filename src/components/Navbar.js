import React, { useState } from 'react';
import { Store, Phone, Menu, X } from 'lucide-react';

function Navbar({ openWhatsApp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      <nav className="bg-white shadow-sm px-5 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-900 rounded-xl flex items-center justify-center">
            <Store size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-green-900 leading-none">Sharnam Mart</h1>
            <p className="text-orange-600 text-xs font-bold uppercase">Shajapur, MP</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-sm font-bold text-green-900">
          <a href="#rates" className="hover:text-orange-600">Bulk Rates</a>
          <a href="#clearance" className="text-red-600">Bachat Bazaar</a>
          <a href="#categories" className="hover:text-orange-600">Categories</a>
        </div>

        <div className="hidden md:flex gap-3">
          <button
            onClick={() => openWhatsApp("Hi! Bulk order karna hai:")}
            className="bg-green-900 text-white px-5 py-2 rounded-full text-sm font-bold"
          >
            Bulk Order
          </button>
        </div>

        <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={26} className="text-green-900" />
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black opacity-50" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col p-6 gap-6">
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-xl text-green-900">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)}>
                <X size={24} className="text-green-900" />
              </button>
            </div>
            <a href="#rates" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-green-900 border-b pb-4">
              Bulk Rates
            </a>
            <a href="#clearance" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-red-600 border-b pb-4">
              Bachat Bazaar
            </a>
            <a href="#categories" onClick={() => setMobileMenuOpen(false)} className="text-lg font-bold text-green-900 border-b pb-4">
              Categories
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); openWhatsApp("Hi! Order karna hai:"); }}
              className="bg-green-900 text-white py-3 rounded-xl font-bold"
            >
              WhatsApp Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;