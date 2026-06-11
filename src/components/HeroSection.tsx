import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (imageRef.current) {
        const scrolled = window.scrollY;
        const parallaxSpeed = 0.2;
        imageRef.current.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 96;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative min-h-screen bg-cream flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 py-20 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="lg:col-span-7 space-y-8 hero-content">
            <h1 className="font-heading font-bold text-6xl md:text-8xl lg:text-9xl text-text leading-none tracking-tight">
              <span className="block">{siteContent.hero.headline.line1}</span>
              <span className="block ml-4 md:ml-8">
                {siteContent.hero.headline.line2}
              </span>
            </h1>

            <p className="font-body text-xl md:text-2xl text-text-muted max-w-xl leading-relaxed hero-subtext">
              {siteContent.hero.subtext}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 hero-ctas">
              <button
                onClick={() => scrollToSection('#booking')}
                className="bg-primary text-white rounded-full px-8 py-4 text-lg font-medium shadow-md hover:bg-primary-dark hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                {siteContent.hero.primaryCTA}
              </button>
              <button
                onClick={() => scrollToSection('#menu')}
                className="border-2 border-border text-text rounded-full px-8 py-4 text-lg font-medium hover:border-primary hover:text-primary transition-all duration-200"
              >
                {siteContent.hero.secondaryCTA}
              </button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="lg:col-span-5 relative hero-image">
            <div
              ref={imageRef}
              className="relative aspect-[4/5] md:aspect-[3/4] rounded-l-3xl overflow-hidden shadow-xl transition-transform duration-100 ease-linear"
            >
              <img
                src={siteContent.hero.imageUrl}
                alt={siteContent.hero.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-text/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
