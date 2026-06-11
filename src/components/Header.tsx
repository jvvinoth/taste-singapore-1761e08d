import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 96; // header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'bg-cream/95 backdrop-blur-xl shadow-soft'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`font-heading text-2xl md:text-3xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-text' : 'text-white'
              }`}
            >
              {siteContent.brand.name}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {siteContent.nav.links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`font-body font-medium text-base transition-colors duration-200 hover:text-primary ${
                    isScrolled ? 'text-text' : 'text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop CTA */}
            <button
              onClick={() => scrollToSection('#booking')}
              className="hidden lg:block bg-primary text-white rounded-full px-6 py-3 text-base font-medium shadow-md hover:bg-primary-dark hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              {siteContent.nav.cta}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className={`lg:hidden transition-colors duration-300 ${
                isScrolled ? 'text-text' : 'text-white'
              }`}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-cream">
            <div className="flex flex-col items-center justify-center min-h-screen px-6 py-20">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-8 right-6 text-text"
                aria-label="Close menu"
              >
                <X size={32} />
              </button>

              <nav className="flex flex-col items-center gap-6">
                {siteContent.nav.links.map((link, index) => (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="font-heading text-4xl font-bold text-text hover:text-primary transition-colors duration-200"
                    style={{
                      animation: `fadeInUp 0.5s ease forwards ${index * 0.05}s`,
                      opacity: 0,
                    }}
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection('#booking')}
                  className="mt-4 bg-primary text-white rounded-full px-8 py-4 text-lg font-medium shadow-md hover:bg-primary-dark transition-all duration-200"
                  style={{
                    animation: `fadeInUp 0.5s ease forwards ${
                      siteContent.nav.links.length * 0.05
                    }s`,
                    opacity: 0,
                  }}
                >
                  {siteContent.nav.cta}
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
