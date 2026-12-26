import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types/catalog';
import { BRANDS } from '../data/brands';
import { BrandMark } from '../components/BrandMark';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';

interface BrandsPageProps {
  products: Product[];
  onSelectBrandInCatalog: (brandName: string) => void;
  onViewProduct: (product: Product) => void;
}

export function BrandsPage({
  products,
  onSelectBrandInCatalog,
  onViewProduct,
}: BrandsPageProps) {
  const [activeBrandId, setActiveBrandId] = useState<string>('powerage');
  const activeBrand = BRANDS.find((b) => b.id === activeBrandId) || BRANDS[0];
  const brandProducts = products.filter(
    (p) => p.brand.toUpperCase() === activeBrand.name.toUpperCase()
  );

  return (
    <div className="bg-[#F6F7F8] min-h-[70vh]">
      <section className="bg-[#0F1012] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#E5384F] mb-2">
            Our Brands
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Authorized & Trusted Power Brands
          </h1>
          <p className="mt-3 text-base text-neutral-300 max-w-2xl leading-relaxed">
            Click any brand below to review its description and explore all
            corresponding PowerAge Electronics listings.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Core Requested Brands */}
        <div>
          <h2 className="font-display font-bold text-xl text-[#141619] mb-4">
            Primary Brands
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRANDS.filter((b) => b.featured).map((brand) => {
              const count = products.filter(
                (p) => p.brand.toUpperCase() === brand.name.toUpperCase()
              ).length;
              const isSelected = brand.id === activeBrandId;
              return (
                <button
                  key={brand.id}
                  onClick={() => setActiveBrandId(brand.id)}
                  className={`pa-card-lift bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center min-h-[132px] border transition-colors ${
                    isSelected
                      ? 'border-[#C8102E] ring-1 ring-[#C8102E]'
                      : 'border-[#E4E6E9] hover:border-[#141619]'
                  }`}
                >
                  <BrandMark brand={brand} size="md" />
                  <p className="mt-2.5 text-xs text-[#5A606A]">
                    {count > 0 ? `${count} listed` : 'Available on inquiry'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional Stocked Brands */}
        <div>
          <h2 className="font-display font-bold text-xl text-[#141619] mb-4">
            Additional Brands in Our Product Gallery
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRANDS.filter((b) => !b.featured).map((brand) => {
              const count = products.filter(
                (p) => p.brand.toUpperCase() === brand.name.toUpperCase()
              ).length;
              const isSelected = brand.id === activeBrandId;
              return (
                <button
                  key={brand.id}
                  onClick={() => setActiveBrandId(brand.id)}
                  className={`pa-card-lift bg-white rounded-lg p-6 flex flex-col items-center justify-center text-center min-h-[120px] border transition-colors ${
                    isSelected
                      ? 'border-[#C8102E] ring-1 ring-[#C8102E]'
                      : 'border-[#E4E6E9] hover:border-[#141619]'
                  }`}
                >
                  <BrandMark brand={brand} size="md" />
                  <p className="mt-2.5 text-xs text-[#5A606A]">
                    {count > 0 ? `${count} listed` : 'Available on inquiry'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Brand Spotlight & Product Listing */}
        <section className="bg-white border border-[#E4E6E9] rounded-lg p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E4E6E9]">
            <div className="space-y-2.5 max-w-2xl">
              <div className="py-1">
                <BrandMark brand={activeBrand} size="lg" />
              </div>
              <p className="text-sm font-medium text-[#C8102E]">
                {activeBrand.tagline}
              </p>
              <p className="text-sm sm:text-base text-[#4B515A] leading-relaxed">
                {activeBrand.description}
              </p>
            </div>

            <button
              onClick={() => onSelectBrandInCatalog(activeBrand.name)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#141619] hover:bg-[#C8102E] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              <span>Filter {activeBrand.name} in Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {brandProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={onViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-8 text-center max-w-xl mx-auto space-y-4">
              <h3 className="font-display font-bold text-xl text-[#141619]">
                Inquire for {activeBrand.name} Stock & Availability
              </h3>
              <p className="text-sm text-[#5A606A] leading-relaxed">
                Official {activeBrand.name} product photos have not yet been
                uploaded to the online catalog. Contact our Lahore office via
                WhatsApp for current models, specifications, and quotations.
              </p>
              <div className="flex justify-center pt-1">
                <WhatsAppDualButtons
                  message={`Hello PowerAge Electronics, I am interested in ${activeBrand.name} products. Please share available models and availability.`}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
