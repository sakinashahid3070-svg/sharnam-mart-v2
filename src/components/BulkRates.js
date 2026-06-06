import React from 'react';
import { BULK_RATES } from '../data/storeData';

function BulkRates() {
  return (
    <section id="rates" className="max-w-6xl mx-auto px-5 py-12">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-start 
      sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-green-900">
            📊 Aaj Ke Bulk Rates
          </h2>
          <p className="text-gray-500 font-semibold mt-1 text-sm">
            Daily updated commodity prices
          </p>
        </div>
        <div className="bg-orange-50 text-orange-600 px-4 py-2 rounded-full 
        text-xs font-bold border border-orange-200 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          Live Updated
        </div>
      </div>

      {/* RATES GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {BULK_RATES.map((rate, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-2xl border border-green-100 
            shadow-sm flex flex-col justify-between hover:shadow-md 
            transition-shadow cursor-pointer"
          >
            <p className="font-bold text-gray-600 text-sm mb-3 leading-tight">
              {rate.name}
            </p>
            <div className="flex items-end justify-between">
              <p className="font-extrabold text-xl text-green-900">
                {rate.price}
              </p>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-lg ${
                  rate.trend === 'up'
                    ? 'bg-red-100 text-red-600'
                    : rate.trend === 'down'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {rate.trend === 'up' ? '↑' : rate.trend === 'down' ? '↓' : '–'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BulkRates;