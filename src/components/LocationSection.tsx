import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-secondary uppercase tracking-widest mb-3">
            {siteContent.location.eyebrow}
          </p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text tracking-tight">
            {siteContent.location.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-cream rounded-2xl p-8 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-text mb-2">
                    Address
                  </h3>
                  <address className="font-body text-base text-text-muted not-italic leading-relaxed">
                    {siteContent.location.address.line1}
                    <br />
                    {siteContent.location.address.line2}
                    <br />
                    {siteContent.location.address.line3}
                  </address>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-cream rounded-2xl p-8 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Clock className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-text mb-2">
                    Opening Hours
                  </h3>
                  <div className="font-body text-base text-text-muted space-y-1">
                    <p>{siteContent.location.hours.weekdays}</p>
                    <p>{siteContent.location.hours.weekends}</p>
                    <p className="text-sm italic mt-2">
                      {siteContent.location.hours.closed}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={`tel:${siteContent.location.phone}`}
                className="bg-cream rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-200">
                    <Phone className="text-accent" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-muted">Phone</p>
                    <p className="font-medium text-text">{siteContent.location.phone}</p>
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${siteContent.location.email}`}
                className="bg-cream rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-200">
                    <Mail className="text-accent" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-muted">Email</p>
                    <p className="font-medium text-text text-sm">
                      {siteContent.location.email}
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column - Map */}
          <div className="relative">
            <div className="sticky top-28 rounded-2xl overflow-hidden shadow-xl h-[500px] lg:h-[600px]">
              <iframe
                src={siteContent.location.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Taste Singapore Location"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
