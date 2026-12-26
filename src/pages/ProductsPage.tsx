import React, { useMemo } from 'react';
import { Search, X, PlusCircle, RotateCcw } from 'lucide-react';
import { Product, CategoryId } from '../types/catalog';
import { CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';

interface ProductsPageProps {
  products: Product[];
  selectedCategory: CategoryId | 'all';
  selectedBrand: string;
  searchQuery: string;
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onBrandChange: (brand: string) => void;
  onSearchChange: (q: string) => void;
  onViewProduct: (product: Product) => void;
  onOpenAddProduct: () => void;
}

export function ProductsPage({
  products,
  selectedCategory,
  selectedBrand,
  searchQuery,
  onCategoryChange,
  onBrandChange,
  onSearchChange,
  onViewProduct,
  onOpenAddProduct,
}: ProductsPageProps) {
  const allBrands = useMemo(() => {
    const names = new Set(BRANDS.map((b) => b.name.toUpperCase()));
    products.forEach((p) => names.add(p.brand.toUpperCase()));
    return Array.from(names);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCategory !== 'all' && !p.categories.includes(selectedCategory)) {
        return false;
      }
      if (
        selectedBrand !== 'all' &&
        p.brand.toUpperCase() !== selectedBrand.toUpperCase()
      ) {
        return false;
      }
      if (q) {
        const hay = [
          p.name,
          p.brand,
          p.model,
          p.description,
          ...p.specs.map((s) => `${s.label} ${s.value}`),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [products, selectedCategory, selectedBrand, searchQuery]);

  const activeCategoryObj =
    selectedCategory === 'all'
      ? null
      : CATEGORIES.find((c) => c.id === selectedCategory) || null;

  const hasFilters =
    selectedCategory !== 'all' || selectedBrand !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="bg-[#F6F7F8] min-h-[70vh]">
      {/* Banner */}
      <section className="bg-[#0F1012] text-white py-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#E5384F] mb-2">
              Product Catalog
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              {activeCategoryObj ? activeCategoryObj.name : 'All Power Products & Systems'}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Browse verified industrial UPS systems, online UPS, voltage stabilizers, line conditioners, batteries, ATS, PDUs, and power conditioning hardware.'}
            </p>
          </div>
          <button
            onClick={onOpenAddProduct}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add / Update Product</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search & Filter Controls */}
        <div className="bg-white border border-[#E4E6E9] rounded-lg p-5 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-[#5A606A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by product name, model number, brand, or spec..."
                aria-label="Search products"
                className="w-full pl-10 pr-9 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5A606A] hover:text-[#141619]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as CategoryId | 'all')}
                aria-label="Filter by category"
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md bg-white focus:outline-none focus:border-[#C8102E]"
              >
                <option value="all">All 11 Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.indexLabel}. {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => onBrandChange(e.target.value)}
                aria-label="Filter by brand"
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md bg-white focus:outline-none focus:border-[#C8102E]"
              >
                <option value="all">All Brands</option>
                {allBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Category Tab Bar */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#F0F1F3]">
            <button
              onClick={() => onCategoryChange('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#141619] text-white'
                  : 'bg-[#F3F4F6] text-[#2B2F36] hover:bg-[#E4E6E9]'
              }`}
            >
              All ({products.length})
            </button>
            {CATEGORIES.map((cat) => {
              const count = products.filter((p) => p.categories.includes(cat.id)).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#C8102E] text-white'
                      : 'bg-[#F3F4F6] text-[#2B2F36] hover:bg-[#E4E6E9]'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-sm text-[#5A606A]">
          <p className="tabular-nums">
            Showing <strong className="text-[#141619]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
            {selectedBrand !== 'all' ? ` · Brand: ${selectedBrand}` : ''}
            {activeCategoryObj ? ` · ${activeCategoryObj.name}` : ''}
          </p>
          {hasFilters && (
            <button
              onClick={() => {
                onCategoryChange('all');
                onBrandChange('all');
                onSearchChange('');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8102E] hover:text-[#141619] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Grid or Honest Empty/Inquiry State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E4E6E9] rounded-lg p-10 text-center max-w-2xl mx-auto space-y-5">
            <h2 className="font-display font-bold text-2xl text-[#141619]">
              {activeCategoryObj
                ? `${activeCategoryObj.name} — Available on Direct Inquiry`
                : 'No Matching Products Found'}
            </h2>
            <p className="text-sm sm:text-base text-[#5A606A] leading-relaxed">
              {activeCategoryObj
                ? `Official photos and model sheets for ${activeCategoryObj.name} have not been uploaded yet. Contact us directly on WhatsApp for current stock, brands, and technical specifications—or add listings yourself using the Catalog Manager.`
                : 'Try adjusting your search keywords or brand filter, or reach out on WhatsApp to ask about a specific model.'}
            </p>
            <div className="flex justify-center pt-1">
              <WhatsAppDualButtons
                message={`Hello PowerAge Electronics, I am interested in ${
                  activeCategoryObj ? activeCategoryObj.name : selectedBrand !== 'all' ? selectedBrand : 'your products'
                }. Please share available models, specifications, and availability.`}
              />
            </div>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                onClick={onOpenAddProduct}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#141619] border border-[#D4D7DC] hover:border-[#141619] rounded-md transition-colors"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Add Product to Catalog</span>
              </button>
              {hasFilters && (
                <button
                  onClick={() => {
                    onCategoryChange('all');
                    onBrandChange('all');
                    onSearchChange('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-[#C8102E] hover:underline"
                >
                  Show All Products
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
