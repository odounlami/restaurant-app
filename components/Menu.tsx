'use client';

import React, { useState } from 'react';
import { SectionTitle } from './SectionTitle';
import { MenuCard } from './MenuCard';
import { menuItems, categories } from '@/lib/data';

export const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('entree');

  const filteredItems = menuItems.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionTitle
          title="Notre Menu"
          subtitle="Découvrez nos créations culinaires, préparées avec passion"
        />

        {/* Category Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`font-body px-6 py-2 rounded-full transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-white text-text/70 hover:text-text border border-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
