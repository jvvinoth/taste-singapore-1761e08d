import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-text text-cream py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <button
              onClick={scrollToTop}
              className="font-heading text-2xl md:text-3xl font-bold mb-4 hover:text-primary transition-colors duration-200"
            >
              {siteContent.brand.name}
            </button>
            <p className="font-body text-text-muted text-sm leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Footer Links */}
          {siteContent.footer.sections.map((section) => (
            <div key={section.title}>
              <h3 className="font-heading text-lg font-semibold mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('#') ? (
                      <button
                        onClick={() => {
                          const id = link.href.replace('#', '');
                          const element = document.getElementById(id);
                          if (element) {
                            const offset = 96;
                            const elementPosition = element.getBoundingClientRect().top;
                            const offsetPosition = elementPosition + window.pageYOffset - offset;
                            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                          }
                        }}
                        className="font-body text-sm text-text-muted hover:text-cream transition-colors duration-200"
                      >
                        {link.label}
                      </button>
                    ) : link.href.startsWith('http') ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-text-muted hover:text-cream transition-colors duration-200 flex items-center gap-2"
                      >
                        {link.label === 'Instagram' && <Instagram size={16} />}
                        {link.label === 'Facebook' && <Facebook size={16} />}
                        {link.label === 'Email us' && <Mail size={16} />}
                        <span>{link.label}</span>
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        className="font-body text-sm text-text-muted hover:text-cream transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-text-muted">
              {siteContent.footer.legal}
            </p>

            <div className="flex items-center gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-cream transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-cream transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="mailto:hello@tastesingapore.sg"
                className="text-text-muted hover:text-cream transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
