'use client';
import React from 'react';
import { MenuItem } from '@/types';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-heading text-2xl text-text">
          {item.name}
        </h3>
        <span className="font-body text-accent text-xl font-semibold ml-4">
          {item.price}€
        </span>
      </div>
      <p className="font-body text-text/70 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
};
