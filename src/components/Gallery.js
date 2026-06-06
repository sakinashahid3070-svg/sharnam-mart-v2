import React from 'react';

function Gallery({ gallery }) {
  return (
    <section id="gallery" className="max-w-6xl mx-auto px-5 py-10">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold text-green-900">
          📸 Inside Sharnam Mart
        </h2>
        <p className="text-gray-500 font-semibold text-sm mt-1">
          Hamare store ki jhalak
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {gallery.map((img, i) => (
          <div
            key={i}
            className="h-36 md:h-52 rounded-2xl overflow-hidden shadow-md 
            hover:shadow-xl transition-shadow"
          >
            <img
              src={img}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 
              transition-transform duration-500"
              alt="Store"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;