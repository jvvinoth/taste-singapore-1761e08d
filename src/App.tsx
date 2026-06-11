import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuHighlights } from './components/MenuHighlights';
import { BookingSection } from './components/BookingSection';
import { StorySection } from './components/StorySection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <HeroSection />
        <MenuHighlights />
        <BookingSection />
        <StorySection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
