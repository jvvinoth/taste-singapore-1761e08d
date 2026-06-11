import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const MenuHighlights: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-reveal]');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="py-16 md:py-24 lg:py-32 bg-cream"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-heading text-5xl md:text-6xl font-bold text-text text-center mb-16 tracking-tight">
          {siteContent.menu.sectionTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8">
          {siteContent.menu.dishes.map((dish, index) => (
            <article
              key={dish.id}
              data-reveal
              className={`menu-card bg-surface rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${dish.colSpan} ${dish.rowSpan}`}
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Image Area */}
              <div
                className={`relative overflow-hidden ${
                  dish.size === 'large'
                    ? 'aspect-[4/3]'
                    : dish.size === 'horizontal'
                    ? 'aspect-[21/9]'
                    : 'aspect-[16/9]'
                }`}
              >
                <img
                  src={dish.imageUrl}
                  alt={dish.imageAlt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text/60 via-text/20 to-transparent"></div>
                
                {/* Price Badge */}
                {dish.price && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2">
                    <span className="text-primary font-medium text-sm">
                      {dish.price}
                    </span>
                  </div>
                )}
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-8">
                <h3 className="font-heading text-3xl md:text-4xl font-semibold text-text mb-2">
                  {dish.name}
                </h3>
                <p className="font-body text-base md:text-lg text-text-muted leading-relaxed line-clamp-2">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
