import React from 'react';
import { Zap, Clock } from 'lucide-react';

function SuperSavers({ deals, openWhatsApp }) {
  return (
    <section className="max-w-6xl mx-auto px-5 py-12">
      
      {/* HEADER */}
      <div className="flex items-center gap-2 mb-8">
        <Zap size={28} className="text-orange-600 fill-orange-600" />
        <h2 className="text-3xl font-extrabold text-green-900">
          Super Savers
        </h2>
      </div>

      {/* DEALS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {deals.map((deal) => {
          const discountPercent = Math.round(
            ((deal.mrp - deal.price) / deal.mrp) * 100
          );

          return (
            <div
              key={deal.id}
              className="bg-white rounded-2xl overflow-hidden border 
              border-gray-100 shadow-sm hover:shadow-md transition-shadow 
              flex flex-col relative group"
            >
              {/* DISCOUNT BADGE */}
              <div className="absolute top-0 left-3 bg-blue-600 text-white 
              text-[10px] font-extrabold px-2 py-1.5 rounded-b-lg z-10 
              text-center leading-none">
                <div>{discountPercent}%</div>
                <div>OFF</div>
              </div>

              {/* PRODUCT IMAGE */}
              <div className="h-36 bg-gray-50 flex items-center 
              justify-center p-4 overflow-hidden">
                <img
                  src={deal.img}
                  alt={deal.name}
                  loading="lazy"
                  className="w-full h-full object-contain mix-blend-multiply 
                  group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* PRODUCT INFO */}
              <div className="p-3 flex flex-col flex-grow">
                {/* IN STORE TAG */}
                <div className="flex items-center gap-1 text-[9px] font-bold 
                text-gray-400 bg-gray-100 w-max px-2 py-0.5 rounded mb-2">
                  <Clock size={9} />
                  In-Store Pickup
                </div>

                {/* NAME */}
                <h3 className="font-bold text-gray-800 text-xs leading-tight 
                flex-grow line-clamp-2 mb-3">
                  {deal.name}
                </h3>

                {/* PRICE + BUTTON */}
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-xs text-gray-400 line-through leading-none">
                      ₹{deal.mrp}
                    </p>
                    <p className="text-base font-extrabold text-green-900 
                    leading-none mt-0.5">
                      ₹{deal.price}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      openWhatsApp(`Hi! Order karna hai: ${deal.name} (₹${deal.price})`)
                    }
                    className="border border-green-700 text-green-700 
                    hover:bg-green-700 hover:text-white transition-colors 
                    px-3 py-1.5 rounded-lg text-xs font-bold uppercase"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SuperSavers;