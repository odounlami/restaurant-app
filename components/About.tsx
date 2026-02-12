'use client';
import React from 'react';
import { SectionTitle } from './SectionTitle';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-creme">
      <div className="container mx-auto px-6">
        <SectionTitle
          title="Notre Histoire"
          subtitle="Une passion pour la cuisine authentique et les produits de qualité"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-6">
            <p className="font-body text-lg text-text/80 leading-relaxed">
              Fondé en 2015, La Maison est née de la passion de notre chef pour la 
              gastronomie française traditionnelle revisitée avec une touche moderne. 
              Chaque plat est préparé avec soin, utilisant uniquement des ingrédients 
              frais et locaux.
            </p>
            <p className="font-body text-lg text-text/80 leading-relaxed">
              Notre équipe dévouée s'efforce de créer une expérience culinaire 
              mémorable dans une atmosphère chaleureuse et élégante. Nous croyons 
              que la cuisine est un art qui se partage.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <div className="font-heading text-4xl text-accent mb-2">9+</div>
                <div className="font-body text-sm text-text/70">Années d'expérience</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-4xl text-accent mb-2">50+</div>
                <div className="font-body text-sm text-text/70">Plats signature</div>
              </div>
              <div className="text-center">
                <div className="font-heading text-4xl text-accent mb-2">15K+</div>
                <div className="font-body text-sm text-text/70">Clients satisfaits</div>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-full rounded-2xl overflow-hidden shadow-lg">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070)',
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};
