import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Anuncios from './components/Anuncios';
import Diferenciais from './components/Diferenciais';
import ServicosGrid from './components/ServicosGrid';
import InstagramCTA from './components/InstagramCTA';
import ContatoForm from './components/ContatoForm';
import Footer from './components/Footer';
import WhatsappIcon from './components/WhatsappIcon';

import { translations } from './content/dany.js';

function App() {
  const [lang, setLang] = useState('pt');
  const t = translations[lang] || translations.pt;

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans bg-white text-slate-800">
        <Header lang={lang} setLang={setLang} t={t} />
        <main className="flex-1">
          <Hero t={t} />
          <Anuncios t={t} />
          <Diferenciais t={t} />
          <ServicosGrid t={t} />
          <InstagramCTA t={t} />
          <ContatoForm t={t} />
        </main>
        <Footer t={t} />
        <WhatsappIcon />
      </div>
    </Router>
  );
}

export default App;
