import React, { useState } from 'react';
import { Phone, MessageCircle, Calendar, Users, Clock } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const BookingSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert('Booking request received! We\'ll contact you shortly to confirm.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
      message: '',
    });
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hi! I would like to make a reservation at Taste Singapore.'
    );
    window.open(
      `https://wa.me/${siteContent.booking.whatsappNumber}?text=${message}`,
      '_blank'
    );
  };

  return (
    <section id="booking" className="py-16 md:py-24 lg:py-32 bg-surface">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-secondary uppercase tracking-widest mb-3">
            {siteContent.booking.eyebrow}
          </p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-text mb-6 tracking-tight">
            {siteContent.booking.title}
          </h2>
          <p className="font-body text-lg md:text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            {siteContent.booking.description}
          </p>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <a
            href={`tel:${siteContent.booking.phoneNumber}`}
            className="flex items-center justify-center gap-3 bg-cream rounded-2xl p-6 border-2 border-border hover:border-primary transition-all duration-200 group"
          >
            <Phone className="text-primary group-hover:scale-110 transition-transform duration-200" size={24} />
            <div className="text-left">
              <p className="text-sm font-medium text-text-muted">Call us</p>
              <p className="font-medium text-text">{siteContent.booking.phoneDisplay}</p>
            </div>
          </a>

          <button
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-3 bg-secondary text-white rounded-2xl p-6 hover:bg-secondary/90 transition-all duration-200 group shadow-md hover:shadow-lg"
          >
            <MessageCircle className="group-hover:scale-110 transition-transform duration-200" size={24} />
            <div className="text-left">
              <p className="text-sm font-medium text-white/80">Quick order</p>
              <p className="font-medium">{siteContent.booking.whatsappDisplay}</p>
            </div>
          </button>
        </div>

        {/* Hours */}
        <div className="text-center mb-12">
          <p className="text-sm text-text-muted">{siteContent.booking.hours}</p>
        </div>

        {/* Booking Form */}
        <div className="bg-cream rounded-3xl p-8 md:p-12 shadow-lg">
          <h3 className="font-heading text-2xl md:text-3xl font-semibold text-text mb-6 text-center">
            {siteContent.booking.formTitle}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                Phone *
              </label>
              <input
                type="tel"
                id="phone"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                placeholder="+65 1234 5678"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-text mb-2">
                  <Calendar className="inline mr-1" size={16} />
                  Date *
                </label>
                <input
                  type="date"
                  id="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label htmlFor="time" className="block text-sm font-medium text-text mb-2">
                  <Clock className="inline mr-1" size={16} />
                  Time *
                </label>
                <input
                  type="time"
                  id="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                />
              </div>

              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-text mb-2">
                  <Users className="inline mr-1" size={16} />
                  Guests *
                </label>
                <select
                  id="guests"
                  required
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                  <option value="9+">9+ guests</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                Special requests (optional)
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors duration-200 resize-none"
                placeholder="Any dietary requirements or special occasions?"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white rounded-full px-8 py-4 text-lg font-medium shadow-md hover:bg-primary-dark hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              {siteContent.booking.formCTA}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
