import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types/catalog';
import { CATEGORIES } from '../data/categories';
import { buildWhatsAppUrl, buildProductInquiryMessage } from '../data/company';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const categoryName =
    CATEGORIES.find((c) => c.id === product.primaryCategory)?.shortName || '';
  const inquiryMessage = buildProductInquiryMessage(
    product.name,
    product.brand,
    product.model
  );

  // Studio white-background images look sharpest with object-contain on white canvas
  const isCleanCutout =
    product.images[0]?.includes('ritar-rt12120-clean') ||
    product.images[0]?.includes('def79b2c') ||
    product.images[0]?.includes('5cd22ba9') ||
    product.images[0]?.includes('bd4cff51') ||
    product.images[0]?.includes('98b22948') ||
    product.images[0]?.includes('1d749bed') ||
    product.images[0]?.includes('f6ab5dd7');

  return (
    <article className="group pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#141619] rounded-lg overflow-hidden flex flex-col h-full">
      <button
        onClick={() => onViewDetails(product)}
        className={`block w-full aspect-[4/3] overflow-hidden text-left ${
          isCleanCutout ? 'bg-white p-4' : 'bg-[#F3F4F6]'
        }`}
        aria-label={`View details for ${product.name}`}
      >
        <SafeImage
          src={product.images[0] || ''}
          alt={product.name}
          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
            isCleanCutout ? 'object-contain' : 'object-cover'
          }`}
          containerClassName="w-full h-full"
        />
      </button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#5A606A] mb-2">
          <span className="font-semibold text-[#C8102E]">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{categoryName}</span>
        </div>

        <button
          onClick={() => onViewDetails(product)}
          className="text-left group/title focus-visible:outline-2 focus-visible:outline-[#C8102E]"
        >
          <h3 className="font-display font-bold text-base text-[#141619] group-hover/title:text-[#C8102E] transition-colors leading-snug line-clamp-2">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 font-mono text-xs text-[#5A606A] truncate tabular-nums">
          Model: {product.model}
        </p>

        <div className="mt-3 pt-3 border-t border-[#F0F1F3] flex items-center justify-between gap-2 text-xs">
          <span className="text-[#141619] font-medium">
            {product.availability}
          </span>
          {product.price ? (
            <span className="font-mono font-semibold text-[#141619] tabular-nums">
              {product.price}
            </span>
          ) : (
            <span className="text-[#5A606A]">Request Quote</span>
          )}
        </div>

        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            onClick={() => onViewDetails(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#141619] border border-[#D4D7DC] hover:border-[#141619] hover:bg-[#F6F7F8] rounded-md transition-colors whitespace-nowrap"
          >
            <span>Specifications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <a
            href={buildWhatsAppUrl('whatsapp1', inquiryMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#14803C] hover:bg-[#0F6830] rounded-md transition-colors whitespace-nowrap shrink-0"
            title={`Inquire on WhatsApp 1 (${product.name})`}
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Inquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}
