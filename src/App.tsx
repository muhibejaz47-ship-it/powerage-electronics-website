import React, { useState, useEffect, useCallback } from 'react';
import { PageRoute, CategoryId, Product } from './types/catalog';
import { INITIAL_PRODUCTS } from './data/catalog';
import { COMPANY } from './data/company';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/WhatsAppWidgets';
import { CatalogManager } from './components/CatalogManager';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BrandsPage } from './pages/BrandsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

const STORAGE_KEY = 'powerage_catalog_v1';

function loadCatalog(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PRODUCTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(loadCatalog);
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  const [catalogManagerOpen, setCatalogManagerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Sync catalog changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  // Sync hash navigation on initial load and back/forward
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === 'home') {
        setCurrentPage('home');
      } else if (hash === 'about' || hash === 'products' || hash === 'brands' || hash === 'projects' || hash === 'contact') {
        setCurrentPage(hash);
      } else if (hash.startsWith('product/')) {
        const id = hash.slice('product/'.length);
        setActiveProductId(id);
        setCurrentPage('product-detail');
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  // SEO-friendly document title & meta description per view
  const activeProduct = products.find((p) => p.id === activeProductId) || null;

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      home: `${COMPANY.name} — ${COMPANY.tagline} | Lahore, Pakistan`,
      about: `About Us — ${COMPANY.name} | Lahore, Pakistan`,
      products: `Products & Power Catalog — ${COMPANY.name}`,
      'product-detail': activeProduct
        ? `${activeProduct.name} (${activeProduct.brand}) — ${COMPANY.name}`
        : `Product Details — ${COMPANY.name}`,
      brands: `Our Brands — POWERAGE, APC, EATON, VERTIV & More | ${COMPANY.name}`,
      projects: `Our Projects & Industrial Gallery — ${COMPANY.name}`,
      contact: `Contact Us — ${COMPANY.name} | Temple Road, Lahore`,
    };
    document.title = titles[currentPage];

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      const desc =
        currentPage === 'product-detail' && activeProduct
          ? `${activeProduct.name} by ${activeProduct.brand}. ${activeProduct.description}`
          : `PowerAge Electronics Lahore — Total Power Solutions. UPS systems, Voltage Stabilizers, Line Conditioners, Solar Systems, Batteries, ATS & PDUs. WhatsApp: 03004139423 / 03110255517 | PTCL: 04236309423.`;
      descMeta.setAttribute('content', desc);
    }
  }, [currentPage, activeProduct]);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    if (page !== 'product-detail') {
      window.location.hash = page === 'home' ? '' : page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectCategory = useCallback((catId: CategoryId) => {
    setSelectedCategory(catId);
    setSelectedBrand('all');
    setSearchQuery('');
    setCurrentPage('products');
    window.location.hash = 'products';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBrand = useCallback((brandName: string) => {
    setSelectedBrand(brandName.toUpperCase());
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentPage('products');
    window.location.hash = 'products';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewProduct = useCallback((product: Product) => {
    setActiveProductId(product.id);
    setCurrentPage('product-detail');
    window.location.hash = `product/${product.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSaveProduct = useCallback((updated: Product) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === updated.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [updated, ...prev];
    });
    setActiveProductId(updated.id);
  }, []);

  const handleDeleteProduct = useCallback(
    (productId: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      if (activeProductId === productId) {
        setActiveProductId(null);
        navigate('products');
      }
    },
    [activeProductId, navigate]
  );

  const handleResetCatalog = useCallback(() => {
    setProducts(INITIAL_PRODUCTS);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141619]">
      <Header currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            onNavigate={navigate}
            onSelectCategory={handleSelectCategory}
            onSelectBrand={handleSelectBrand}
            onViewProduct={handleViewProduct}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}

        {currentPage === 'products' && (
          <ProductsPage
            products={products}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            searchQuery={searchQuery}
            onCategoryChange={setSelectedCategory}
            onBrandChange={setSelectedBrand}
            onSearchChange={setSearchQuery}
            onViewProduct={handleViewProduct}
            onOpenAddProduct={() => {
              setEditingProduct(null);
              setCatalogManagerOpen(true);
            }}
          />
        )}

        {currentPage === 'product-detail' &&
          (activeProduct ? (
            <ProductDetailPage
              product={activeProduct}
              allProducts={products}
              onBack={() => navigate('products')}
              onSelectBrand={handleSelectBrand}
              onViewProduct={handleViewProduct}
              onEditProduct={(prod) => {
                setEditingProduct(prod);
                setCatalogManagerOpen(true);
              }}
            />
          ) : (
            <ProductsPage
              products={products}
              selectedCategory={selectedCategory}
              selectedBrand={selectedBrand}
              searchQuery={searchQuery}
              onCategoryChange={setSelectedCategory}
              onBrandChange={setSelectedBrand}
              onSearchChange={setSearchQuery}
              onViewProduct={handleViewProduct}
              onOpenAddProduct={() => {
                setEditingProduct(null);
                setCatalogManagerOpen(true);
              }}
            />
          ))}

        {currentPage === 'brands' && (
          <BrandsPage
            products={products}
            onSelectBrandInCatalog={handleSelectBrand}
            onViewProduct={handleViewProduct}
          />
        )}

        {currentPage === 'projects' && <ProjectsPage />}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectCategory={handleSelectCategory}
        onOpenCatalogManager={() => {
          setEditingProduct(null);
          setCatalogManagerOpen(true);
        }}
      />

      <FloatingWhatsApp />

      <CatalogManager
        isOpen={catalogManagerOpen}
        onClose={() => {
          setCatalogManagerOpen(false);
          setEditingProduct(null);
        }}
        products={products}
        editingProduct={editingProduct}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetCatalog={handleResetCatalog}
      />
    </div>
  );
}
