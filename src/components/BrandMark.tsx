import React from 'react';
import { Brand } from '../types/catalog';

interface BrandMarkProps {
  brand: Brand;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ brand, size = 'md' }: BrandMarkProps) {
  if (brand.logoImage) {
    const heightClass =
      size === 'lg' ? 'h-11' : size === 'sm' ? 'h-7' : 'h-9';
    return (
      <img
        src={brand.logoImage}
        alt={`${brand.name} logo`}
        className={`${heightClass} w-auto max-w-full object-contain`}
      />
    );
  }

  const textClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl'
      : size === 'sm'
      ? 'text-base'
      : 'text-xl sm:text-2xl';

  return (
    <span
      className={`font-display font-extrabold tracking-tight leading-none select-none ${textClass}`}
      style={{ color: brand.wordmarkColor }}
    >
      {brand.name}
    </span>
  );
}
