import React, { useState, useEffect } from 'react';
import { ArrowLeft, Phone, Pencil, CheckCircle2, Mail } from 'lucide-react';
import { Product } from '../types/catalog';
import { CATEGORIES } from '../data/categories';
import { COMPANY, buildProductInquiryMessage } from '../data/company';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onBack: () => void;
  onSelectBrand: (brandName: string) => void;
  onViewProduct: (product: Product) => void;
  onEditProduct: (product: Product) => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  onBack,
  onSelectBrand,
  onViewProduct,
  onEditProduct,
}: ProductDetailPageProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const activeImage = product.images[activeImageIdx] || '';
  const inquiryMessage = buildProductInquiryMessage(
    product.name,
    product.brand,
    product.model
  );

  const isCleanCutout =
    activeImage.includes('ritar-rt12120-clean') ||
    activeImage.includes('def79b2c') ||
    activeImage.includes('5cd22ba9') ||
    activeImage.includes('bd4cff51') ||
    activeImage.includes('98b22948') ||
    activeImage.includes('1d749bed') ||
    activeImage.includes('f6ab5dd7');

  const related = allProducts
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.primaryCategory === product.primaryCategory ||
          p.brand.toUpperCase() === product.brand.toUpperCase())
    )
    .slice(0, 3);

  const categoryNames = product.categories
    .map((id) => CATEGORIES.find((c) => c.id === id)?.name)
    .filter(Boolean);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Breadcrumb / Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5A606A] hover:text-[#141619] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Product Catalog</span>
          </button>

          <button
            onClick={() => onEditProduct(product)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#5A606A] border border-[#E4E6E9] hover:border-[#141619] hover:text-[#141619] rounded-md transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Listing</span>
          </button>
        </div>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className={`aspect-[4/3] rounded-lg border border-[#E4E6E9] overflow-hidden ${
                isCleanCutout ? 'bg-white p-6' : 'bg-[#F3F4F6]'
              }`}
            >
              <SafeImage
                src={activeImage}
                alt={`${product.name} — view ${activeImageIdx + 1}`}
                loading="eager"
                className="w-full h-full object-contain"
                containerClassName="w-full h-full"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square rounded-md border overflow-hidden bg-[#F6F7F8] transition-colors ${
                      idx === activeImageIdx
                        ? 'border-[#C8102E] ring-1 ring-[#C8102E]'
                        : 'border-[#E4E6E9] hover:border-[#141619]'
                    }`}
                    aria-label={`Select image ${idx + 1}`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      containerClassName="w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Information & Direct Inquiry Module */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A606A] mb-2">
                <button
                  onClick={() => onSelectBrand(product.brand)}
                  className="font-semibold text-[#C8102E] hover:underline"
                >
                  {product.brand}
                </button>
                <span aria-hidden="true">·</span>
                <span>{categoryNames.join(' / ')}</span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#141619] leading-tight">
                {product.name}
              </h1>

              <p className="mt-2 font-mono text-sm text-[#5A606A] tabular-nums">
                Model Number: <strong className="text-[#141619]">{product.model}</strong>
              </p>
            </div>

            {/* Availability & Optional Price */}
            <div className="py-4 border-y border-[#E4E6E9] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#141619]">
                <CheckCircle2 className="w-4 h-4 text-[#14803C]" />
                <span>{product.availability}</span>
              </div>

              <div className="text-right">
                {product.price ? (
                  <p className="font-display font-bold text-2xl text-[#141619] tabular-nums">
                    {product.price}
                  </p>
                ) : (
                  <p className="text-sm font-semibold text-[#5A606A]">
                    Contact for Current Pricing
                  </p>
                )}
              </div>
            </div>

            <p className="text-base text-[#4B515A] leading-relaxed">
              {product.description}
            </p>

            {/* WhatsApp Inquiry Actions */}
            <div className="bg-[#F6F7F8] border border-[#E4E6E9] rounded-lg p-5 space-y-3.5">
              <p className="text-sm font-semibold text-[#141619]">
                Inquire About This Product on WhatsApp
              </p>
              <WhatsAppDualButtons message={inquiryMessage} layout="stack" />

              <div className="pt-2 border-t border-[#E4E6E9] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A606A]">
                <a
                  href={COMPANY.phones.ptcl.telHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#141619] hover:text-[#C8102E] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>PTCL Landline: </span>
                  <span className="font-mono tabular-nums">
                    {COMPANY.phones.ptcl.display}
                  </span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    `Product Inquiry: ${product.name}`
                  )}&body=${encodeURIComponent(inquiryMessage)}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#C8102E] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
            </div>

            {/* Verified Specifications Table */}
            {product.specs.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-lg text-[#141619] mb-3">
                  Technical Specifications
                </h2>
                <div className="border border-[#E4E6E9] rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-[#E4E6E9]">
                      {product.specs.map((spec) => (
                        <tr key={`${spec.label}-${spec.value}`}>
                          <th className="w-[42%] px-4 py-3 text-left font-medium text-[#5A606A] bg-[#F6F7F8]">
                            {spec.label}
                          </th>
                          <td className="px-4 py-3 text-[#141619] font-mono text-xs sm:text-sm tabular-nums">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-xs text-[#5A606A]">
                  Only specifications visible on official labeling or product documentation are listed above. Contact us for full OEM datasheets.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E4E6E9]">
            <h2 className="font-display font-bold text-2xl text-[#141619] mb-6">
              Related Power Solutions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onViewDetails={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
