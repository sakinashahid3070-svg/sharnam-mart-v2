import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../data/storeData';

function HeroSearch({ openWhatsApp }) {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const query = searchQuery.toLowerCase();
    const results = [];

    for (const cat of CATEGORIES) {
      for (const prod of cat.products) {
        if (prod.name.toLowerCase().includes(query)) {
          results.push({ ...prod, category: cat.label });
        }
        if (results.length >= 6) break;
      }
      if (results.length >= 6) break;
    }
    return results;
  }, [searchQuery]);

  return (
    <section 
      // DHYAN DEIN: Maine yahan se 'overflow-hidden' hata diya hai taaki parallax kaam kare
      className="relative px-5 py-24 flex flex-col items-center text-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2000')",
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-green-900/70 backdrop-blur-[2px]"></div>

      {/* HEADING */}
      <div className="relative z-10 w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-3">
          Ghar se price check karo. <br />
          <span className="text-orange-400">Bina dukaan gaye.</span>
        </h1>

        <p className="text-green-50 font-semibold mb-8 text-sm md:text-base drop-shadow-md">
          Shajapur ke sabse bade kirana store ka digital price board
        </p>

        {/* SEARCH BAR */}
        <div className="w-full max-w-2xl mx-auto relative">
          <div className="relative">
            <Search
              size={24}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search 'Sugar', 'Atta', 'Cashew'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-36 py-5 rounded-full border-2 border-transparent 
              focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 
              outline-none text-base font-semibold text-green-900 bg-white/95 backdrop-blur-sm shadow-2xl"
            />
            <button
              onClick={() => openWhatsApp(`Hi! Price check karna hai: ${searchQuery}`)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-900 
              text-white px-5 py-3 rounded-full text-sm font-bold 
              hover:bg-green-700 transition-colors"
            >
              Ask Owner
            </button>
          </div>

          {/* SEARCH RESULTS DROPDOWN */}
          {searchQuery.length > 1 && (
            <div className="absolute top-[110%] left-0 right-0 bg-white rounded-3xl 
            shadow-2xl border border-green-100 overflow-hidden text-left z-50">
              {searchResults.length > 0 ? (
                <div className="flex flex-col py-2">
                  {searchResults.map((result, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-6 py-4 
                      hover:bg-green-50 border-b border-gray-50 last:border-0 
                      transition-colors"
                    >
                      <div>
                        <p className="font-bold text-green-900 text-sm">{result.name}</p>
                        <p className="text-xs text-gray-400 font-semibold mt-0.5">{result.category}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-extrabold text-green-900 text-lg">₹{result.price}</p>
                        <button
                          onClick={() => openWhatsApp(`Hi! Reserve karna hai: ${result.name} (₹${result.price})`)}
                          className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition-colors px-4 py-1.5 rounded-lg text-xs font-bold uppercase"
                        >
                          Order
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <Search size={36} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 font-bold text-sm">"{searchQuery}" nahi mila</p>
                  <button
                    onClick={() => openWhatsApp(`Kya aapke paas yeh hai: ${searchQuery}?`)}
                    className="mt-3 bg-green-50 text-green-900 px-4 py-2 rounded-full text-sm font-bold border border-green-200 hover:bg-green-100 transition-colors"
                  >
                    Owner se seedha poochho
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* QUICK TAGS */}
        <div className="flex flex-wrap gap-2 mt-8 justify-center">
          {['Sugar', 'Atta', 'Dal', 'Rice', 'Oil', 'Cashews'].map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="bg-white/20 backdrop-blur-md border border-white/30 text-white 
              px-4 py-2 rounded-full text-sm font-bold hover:bg-white/30 
              transition-colors shadow-sm"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSearch;