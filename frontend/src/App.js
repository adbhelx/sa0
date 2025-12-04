import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Rooms from './components/Rooms';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App" dir="rtl">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Rooms />
      <Gallery />
      <Testimonials />
      <News />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;