import React from 'react';
import { AlertTriangle, Plus } from 'lucide-react';

function BachatBazaar({ items, openWhatsApp }) {
  return (
    <section
      id="clearance"
      className="w-full bg-red-50 py-12 mt-6"
    >
      <div className="max-w-6xl mx-auto px-5">

        {/* HEADER */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-red-600 flex items-center gap-2">
            <AlertTriangle size={28} className="fill-red-600" />
            Bachat Bazaar
          </h2>
          <p className="text-red-800/60 font-semibold text-sm mt-1">
            Near-expiry ya damaged packaging items. Upto 70% OFF. Limited stock!
          </p>
        </div>

        {/* ITEMS HORIZONTAL SCROLL */}
        <div className="flex gap-4 overflow-x-auto pb-4 
        scrollbar-hide snap-x snap-mandatory">
          {items.length > 0 ? (
            items.map((item) => {
              const discountPercent = Math.round(
                ((item.mrp - item.price) / item.mrp) * 100
              );

              return (
                <div
                  key={item.id}
                  className="snap-center shrink-0 w-44 bg-white rounded-2xl 
                  overflow-hidden border border-red-100 shadow-sm flex flex-col"
                >
                  {/* BADGE */}
                  <div className="absolute">
                    <span className="bg-red-600 text-white text-[9px] 
                    font-extrabold px-2 py-1 rounded-br-lg">
                      {item.badge}
                    </span>
                  </div>

                  {/* IMAGE */}
                  <div className="h-28 bg-gray-50 p-3 flex items-center 
                  justify-center relative">
                    <span className="absolute top-2 left-2 bg-red-600 
                    text-white text-[9px] font-extrabold px-2 py-0.5 
                    rounded-full">
                      {discountPercent}% OFF
                    </span>
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* INFO */}
                  <div className="p-3 flex flex-col flex-grow">
                    <h3 className="font-bold text-gray-800 text-xs 
                    leading-tight line-clamp-2 flex-grow mb-2">
                      {item.name}
                    </h3>

                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <p className="text-[10px] text-gray-400 line-through">
                          ₹{item.mrp}
                        </p>
                        <p className="text-sm font-extrabold text-red-600">
                          ₹{item.price}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          openWhatsApp(
                            `Hi! Bachat Bazaar item reserve karna hai: ${item.name} (₹${item.price})`
                          )
                        }
                        className="bg-red-50 text-red-600 hover:bg-red-600 
                        hover:text-white transition-colors p-2 rounded-lg"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="w-full text-center py-10">
              <p className="text-red-400 font-bold">
                Abhi koi clearance item nahi hai
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BachatBazaar;