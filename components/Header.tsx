'use client';

import React, { useState, useEffect } from 'react';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
<header
  className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md text-text' : 'bg-transparent text-white'
  }`}
>
  <nav className="container mx-auto px-6 py-4">
    <div className="flex justify-between items-center">
      <div className="font-heading text-2xl md:text-3xl">
        La Maison
      </div>

      <div className="hidden md:flex items-center space-x-8">
        {['menu','about','contact'].map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className="font-body transition-colors duration-300 hover:text-accent"
          >
            {section === 'about' ? 'À Propos' : section.charAt(0).toUpperCase() + section.slice(1)}
          </button>
        ))}
        <Button
          size="sm"
          onClick={() => scrollToSection('reservation')}
        >
          Réserver
        </Button>
      </div>
    </div>
  </nav>
</header>

  );
};
