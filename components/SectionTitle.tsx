'use client';
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  align = 'center',
}) => {
  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={`mb-16 ${alignmentClasses[align]}`}>
      <h2 className="font-heading text-4xl md:text-5xl text-text mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-lg text-text/70 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};
