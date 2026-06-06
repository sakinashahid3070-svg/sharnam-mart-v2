import React, { useState } from 'react';
import { INITIAL_DEALS, STORE_GALLERY } from './data/storeData';

import Ticker from './components/Ticker';
import Navbar from './components/Navbar';
import HeroSearch from './components/HeroSearch';
import BulkRates from './components/BulkRates';
import SuperSavers from './components/SuperSavers';
import BachatBazaar from './components/BachatBazaar';
import Categories from './components/Categories';
import Stats from './components/Stats';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [gallery, setGallery] = useState(STORE_GALLERY);

  const openWhatsApp = (msg) => {
    window.open(
      `https://wa.me/919999999999?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-green-50">
      <Ticker />
      <Navbar openWhatsApp={openWhatsApp} />
      <HeroSearch openWhatsApp={openWhatsApp} />
      <BulkRates />
      <SuperSavers deals={deals.filter(d => d.type === 'deal')} openWhatsApp={openWhatsApp} />
      <BachatBazaar items={deals.filter(d => d.type === 'clearance')} openWhatsApp={openWhatsApp} />
      <Categories openWhatsApp={openWhatsApp} />
      <Stats />
      <Gallery gallery={gallery} />
      <Footer />
    </div>
  );
}

export default App;