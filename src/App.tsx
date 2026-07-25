import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Specialties from './components/Specialties';
import Education from './components/Education';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Chatbot from './components/Chatbot';
import WhatsAppBtn from './components/WhatsAppBtn';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      {!loading && (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-500 selection:text-white">
          <Header />
          <main>
            <Hero />
            <About />
            <Specialties />
            <Education />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <Chatbot />
          <WhatsAppBtn />
        </div>
      )}
    </>
  );
}

export default App;
