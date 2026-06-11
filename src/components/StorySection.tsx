import React from 'react';
import { siteContent } from '../lib/siteContent';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-16 md:py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={siteContent.story.imageUrl}
                alt={siteContent.story.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-text/40 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-sm font-medium text-secondary uppercase tracking-widest mb-3">
                {siteContent.story.eyebrow}
              </p>
              <h2 className="font-heading text-4xl md:text-6xl font-bold text-text mb-8 tracking-tight">
                {siteContent.story.title}
              </h2>
            </div>

            <div className="space-y-6">
              {siteContent.story.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body text-lg text-text-muted leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Chef's Note */}
            <div className="mt-12 pt-8 border-t-2 border-border">
              <blockquote className="space-y-4">
                <p className="font-heading text-2xl md:text-3xl text-text italic leading-relaxed">
                  "{siteContent.story.chefNote.quote}"
                </p>
                <footer className="font-body text-base text-text-muted">
                  {siteContent.story.chefNote.attribution}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
