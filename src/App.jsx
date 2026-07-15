import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="bg-white min-h-screen text-black antialiased">
      {/* Navigation */}
      <Navbar />

      {/* Floating Call-to-Action */}
      <WhatsAppButton />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Brand Story Section */}
        <About />

        {/* Highlights/Categories Section */}
        <Highlights />

        {/* Masonry Vitrine Gallery */}
        <Gallery />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact, Map, Instagram Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
