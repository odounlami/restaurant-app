'use client';
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  className = '',
}) => {
  const baseStyles = 'font-body font-medium transition-all duration-300 rounded-2xl inline-block text-center';
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg',
    secondary: 'bg-text text-white hover:bg-text/90',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
  };
  
  const sizes = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};
