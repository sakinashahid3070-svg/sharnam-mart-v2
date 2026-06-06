import React, { useState, useMemo } from 'react';
import { Search, X, ShoppingCart } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';

function Categories({ openWhatsApp }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [catSearch, setCatSearch] = useState('');

  const categoryIcons = [
    '🌾', '🌶️', '🥜', '🍿', '🍪', '🍫',
    '📦', '☕', '💪', '🫙', '🧴', '💆',
    '🏠', '👶', '🪔'
  ];

  const aisleResults = useMemo(() => {
    if (activeCategory === null) return [];
    const products = CATEGORIES[activeCategory].products;
    if (!catSearch.trim()) return products;
    return products.filter(p =>
      p.name.toLowerCase().includes(catSearch.toLowerCase())
    );
  }, [activeCategory, catSearch]);

  return (
    <section id="categories" className="max-w-6xl mx-auto px-5 py-16">

      {/* HEADER */}
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-900 mb-2">
          🗂️ Price Check by Category
        </h2>
        <p className="text-gray-500 font-semibold text-sm">
          Kisi bhi category mein tap karo — seedha price dekho
        </p>
      </div>

      {/* CATEGORIES GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat, i) => (
          <div
            key={cat.label}
            onClick={() => {
              setActiveCategory(i);
              setCatSearch('');
            }}
            className="bg-white border border-gray-100 rounded-2xl p-4 
            shadow-sm flex flex-col items-center text-center cursor-pointer 
            hover:border-green-500 hover:shadow-md transition-all"
          >
            <div className="text-4xl mb-3">
              {categoryIcons[i] || '🛒'}
            </div>
            <h4 className="font-extrabold text-sm text-green-900 leading-tight mb-2">
              {cat.label}
            </h4>
            <p className="text-[10px] bg-gray-100 text-gray-500 font-bold 
            px-2 py-0.5 rounded-full">
              {cat.products.length} items
            </p>
          </div>
        ))}
      </div>

      {/* SIDE DRAWER */}
      {activeCategory !== null && (
        <>
          {/* BACKDROP */}
          <div
            className="fixed inset-0 bg-green-900/30 backdrop-blur-sm z-40"
            onClick={() => setActiveCategory(null)}
          />

          {/* DRAWER */}
          <div className="fixed right-0 top-0 bottom-0 z-50 w-full 
          max-w-md bg-white shadow-2xl flex flex-col border-l border-green-100">

            {/* DRAWER HEADER */}
            <div className="p-5 border-b border-gray-100 flex items-center 
            justify-between bg-green-50 sticky top-0">
              <div>
                <h3 className="font-extrabold text-lg text-green-900">
                  {categoryIcons[activeCategory]} {CATEGORIES[activeCategory].label}
                </h3>
                <p className="text-xs text-gray-500 font-bold mt-0.5">
                  {aisleResults.length} products
                </p>
              </div>
              <button
                onClick={() => setActiveCategory(null)}
                className="p-2 bg-white rounded-full border border-gray-200 
                hover:bg-gray-50 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* SEARCH WITHIN CATEGORY */}
            <div className="p-4 border-b border-gray-100">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder={`Search in ${CATEGORIES[activeCategory].label}...`}
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  className="w-full bg-gray-50 pl-9 pr-4 py-2.5 rounded-xl 
                  border border-gray-200 outline-none focus:border-green-500 
                  font-semibold text-sm transition-all"
                />
              </div>
            </div>

            {/* PRODUCTS LIST */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {aisleResults.length > 0 ? (
                aisleResults.map((prod, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 p-4 rounded-xl border border-gray-100 
                    flex justify-between items-center hover:bg-green-50 
                    transition-colors"
                  >
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm leading-tight">
                        {prod.name}
                      </h4>
                      <span className="text-[10px] text-gray-400 font-bold 
                      uppercase tracking-wider mt-1 block">
                        In-Store Rate
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="font-extrabold text-green-900 text-lg">
                        ₹{prod.price}
                      </p>
                      <button
                        onClick={() =>
                          openWhatsApp(
                            `Hi! Reserve karna hai: ${prod.name} (₹${prod.price})`
                          )
                        }
                        className="border border-green-700 text-green-700 
                        hover:bg-green-700 hover:text-white transition-colors 
                        px-3 py-1.5 rounded-lg text-xs font-bold uppercase 
                        flex items-center gap-1"
                      >
                        <ShoppingCart size={12} />
                        Order
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <Search size={36} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-sm text-gray-400 font-bold">
                    "{catSearch}" nahi mila
                  </p>
                </div>
              )}
            </div>

            {/* DRAWER FOOTER */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
              <p className="text-xs font-bold text-gray-400">
                Prices are in-store rates. Subject to change.
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Categories;