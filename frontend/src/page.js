import React from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Achievement from './components/Achievement.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';

function Page() {
  return (
    <div className="min-h-screen bg-slate-950">
          <Hero />
          <Features />
          <Achievement />
          <Testimonials />
          <FAQ />
          <Footer />
        </div>
  );
}

export default Page;
