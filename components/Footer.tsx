'use client';
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text text-white py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div>
            <h4 className="font-heading text-2xl mb-4">La Maison</h4>
            <p className="font-body text-white/70 text-sm">
              Une expérience gastronomique unique au cœur de Paris
            </p>
          </div>

          <div>
            <h5 className="font-body font-semibold mb-4">Navigation</h5>
            <ul className="space-y-2 font-body text-sm">
              <li><a href="#menu" className="text-white/70 hover:text-accent transition-colors">Menu</a></li>
              <li><a href="#about" className="text-white/70 hover:text-accent transition-colors">À Propos</a></li>
              <li><a href="#reservation" className="text-white/70 hover:text-accent transition-colors">Réservation</a></li>
              <li><a href="#contact" className="text-white/70 hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-body font-semibold mb-4">Infos & Horaires</h5>
            <ul className="space-y-2 font-body text-sm text-white/70">
              <li>123 Rue de la Gastronomie</li>
              <li>75001 Paris, France</li>
              <li>+33 1 23 45 67 89</li>
              <li>contact@lamaison.fr</li>
              <li>Mar - Ven: 12h - 22h30</li>
              <li>Sam: 19h - 23h</li>
              <li>Dim: 12h - 15h</li>
              <li>Lun: Fermé</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="font-body text-sm text-white/60">
            © {currentYear} La Maison. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};
