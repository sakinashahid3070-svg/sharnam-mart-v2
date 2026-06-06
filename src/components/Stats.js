import React from 'react';

const STATS = [
  { value: '5000+', label: 'Happy Families' },
  { value: '800+', label: 'Products Stocked' },
  { value: '14', label: 'Years of Trust' },
  { value: '15+', label: 'Categories' },
];

function Stats() {
  return (
    <section className="max-w-6xl mx-auto px-5 py-10">
      <div className="bg-green-900 rounded-3xl p-8 md:p-12 grid 
      grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((stat, i) => (
          <div key={i}>
            <div className="text-3xl md:text-4xl font-extrabold 
            text-orange-400 mb-2">
              {stat.value}
            </div>
            <div className="text-xs font-bold text-white/70 uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;