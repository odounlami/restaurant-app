'use client';
import React from 'react';

export const Contact: React.FC = () => {
  const openingHours = [
    { day: 'Lundi', hours: 'Fermé', closed: true },
    { day: 'Mardi', hours: '12:00 - 14:30 • 19:00 - 22:30', closed: false },
    { day: 'Mercredi', hours: '12:00 - 14:30 • 19:00 - 22:30', closed: false },
    { day: 'Jeudi', hours: '12:00 - 14:30 • 19:00 - 22:30', closed: false },
    { day: 'Vendredi', hours: '12:00 - 14:30 • 19:00 - 22:30', closed: false },
    { day: 'Samedi', hours: '19:00 - 23:00', closed: false },
    { day: 'Dimanche', hours: '12:00 - 15:00', closed: false },
  ];

  const today = (new Date().getDay() + 6) % 7; // Lundi=0

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Horaires */}
          <div className="mb-12 md:mb-0">
            <h3 className="font-heading text-2xl text-text mb-6">Horaires d'ouverture</h3>
            <div className="space-y-3 font-body text-text/90">
              {openingHours.map((item, index) => (
                <div
                  key={index}
                  className={`flex justify-between ${
                    index === today ? 'text-accent font-semibold' : ''
                  }`}
                >
                  <span>{item.day}</span>
                  <span className={item.closed ? 'text-text/40' : ''}>{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact + Map */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl text-text mb-6">Nous contacter</h3>
            <div className="space-y-2 font-body text-text/90 text-sm">
              <div>
                <span className="font-medium">Téléphone: </span>
                <a
                  href="tel:+33123456789"
                  className="text-accent hover:text-accent/80 transition-colors"
                  aria-label="Téléphone La Maison"
                >
                  +33 1 23 45 67 89
                </a>
              </div>
              <div>
                <span className="font-medium">Email: </span>
                <a
                  href="mailto:contact@lamaison.fr"
                  className="text-accent hover:text-accent/80 transition-colors"
                  aria-label="Email La Maison"
                >
                  contact@lamaison.fr
                </a>
              </div>
              <div>
                <span className="font-medium">Adresse: </span>
                <p>123 Rue de la Gastronomie, 75001 Paris, France</p>
              </div>
            </div>

            {/* Google Maps */}
            <div className="mt-4 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-64 md:h-48"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9992!2d2.2945!3d48.8584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66efc2e053b0d%3A0x40b82c3688c9460!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1696740912345!5m2!1sfr!2sfr"
                loading="lazy"
                title="Localisation La Maison"
                aria-hidden="false"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
