import React, { useState, useRef } from 'react';
import { X, Plus, Trash2, Upload, RotateCcw, Download } from 'lucide-react';
import { Product, CategoryId, ProductSpec } from '../types/catalog';
import { CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';

interface CatalogManagerProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  editingProduct?: Product | null;
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onResetCatalog: () => void;
}

export function CatalogManager({
  isOpen,
  onClose,
  products,
  editingProduct,
  onSaveProduct,
  onDeleteProduct,
  onResetCatalog,
}: CatalogManagerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(editingProduct?.name || '');
  const [brand, setBrand] = useState(editingProduct?.brand || 'POWERAGE');
  const [model, setModel] = useState(editingProduct?.model || '');
  const [primaryCategory, setPrimaryCategory] = useState<CategoryId>(
    editingProduct?.primaryCategory || 'industrial-ups'
  );
  const [availability, setAvailability] = useState<Product['availability']>(
    editingProduct?.availability || 'In Stock'
  );
  const [price, setPrice] = useState(editingProduct?.price || '');
  const [description, setDescription] = useState(editingProduct?.description || '');
  const [imageUrl, setImageUrl] = useState(editingProduct?.images[0] || '');
  const [specsText, setSpecsText] = useState(
    editingProduct?.specs.map((s) => `${s.label}: ${s.value}`).join('\n') || ''
  );
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setName(editingProduct?.name || '');
      setBrand(editingProduct?.brand || 'POWERAGE');
      setModel(editingProduct?.model || '');
      setPrimaryCategory(editingProduct?.primaryCategory || 'industrial-ups');
      setAvailability(editingProduct?.availability || 'In Stock');
      setPrice(editingProduct?.price || '');
      setDescription(editingProduct?.description || '');
      setImageUrl(editingProduct?.images[0] || '');
      setSpecsText(
        editingProduct?.specs.map((s) => `${s.label}: ${s.value}`).join('\n') || ''
      );
      setError('');
      setSavedNotice('');
    }
  }, [isOpen, editingProduct]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError('Please choose an image smaller than 4 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Product name is required.');
      return;
    }

    const parsedSpecs: ProductSpec[] = specsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Specification', value: line };
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim(),
        };
      });

    const newProduct: Product = {
      id:
        editingProduct?.id ||
        `custom-${Date.now()}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: name.trim(),
      brand: brand.trim().toUpperCase(),
      model: model.trim() || 'Not Specified',
      primaryCategory,
      categories: Array.from(
        new Set([primaryCategory, ...(editingProduct?.categories || [])])
      ),
      images: imageUrl
        ? [imageUrl, ...(editingProduct?.images.slice(1) || [])]
        : editingProduct?.images || [],
      description:
        description.trim() ||
        'Contact PowerAge Electronics for complete technical documentation and availability.',
      specs: parsedSpecs,
      availability,
      price: price.trim() || undefined,
      featured: editingProduct?.featured || false,
      isUserAdded: editingProduct ? editingProduct.isUserAdded : true,
    };

    onSaveProduct(newProduct);
    setSavedNotice(
      editingProduct
        ? 'Product updated and saved locally in your browser.'
        : 'Product added to the catalog and saved locally.'
    );
    if (!editingProduct) {
      setName('');
      setModel('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setSpecsText('');
    }
    setError('');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'powerage-catalog.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Catalog Manager"
    >
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-lg shadow-2xl border border-[#E4E6E9] flex flex-col overflow-hidden">
        <div className="px-6 py-4 bg-[#141619] text-white flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-display font-bold text-lg">
              {editingProduct ? 'Update Product Listing' : 'Add or Update Catalog Product'}
            </h2>
            <p className="text-xs text-neutral-300 mt-0.5">
              Changes persist in this browser and can be exported as JSON anytime.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-300 hover:text-white rounded-md transition-colors"
            aria-label="Close catalog manager"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="px-4 py-2.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
              {error}
            </div>
          )}
          {savedNotice && (
            <div className="px-4 py-2.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              {savedNotice}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Product Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Eaton 9PX 6kVA Online UPS"
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Brand
              </label>
              <input
                list="pa-brands-list"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
              <datalist id="pa-brands-list">
                {BRANDS.map((b) => (
                  <option key={b.id} value={b.name} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Model Number
              </label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Leave blank if not specified"
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Category
              </label>
              <select
                value={primaryCategory}
                onChange={(e) => setPrimaryCategory(e.target.value as CategoryId)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md bg-white focus:outline-none focus:border-[#C8102E]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Availability
              </label>
              <select
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as Product['availability'])
                }
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md bg-white focus:outline-none focus:border-[#C8102E]"
              >
                <option value="In Stock">In Stock</option>
                <option value="Available on Order">Available on Order</option>
                <option value="Contact for Availability">Contact for Availability</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Price (optional — leave blank to show Request Quote)
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. PKR 125,000"
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Product Image
              </label>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={imageUrl.startsWith('data:') ? '(Uploaded local image ready)' : imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Image path or upload from device"
                  className="flex-1 px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold border border-[#141619] text-[#141619] hover:bg-[#141619] hover:text-white rounded-md transition-colors whitespace-nowrap"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload Image</span>
                </button>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Description
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Accurate product overview without invented specifications."
                className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#141619] mb-1.5">
                Technical Specifications (one per line, format: Label: Value)
              </label>
              <textarea
                rows={4}
                value={specsText}
                onChange={(e) => setSpecsText(e.target.value)}
                placeholder={'Capacity: 6kVA\nInput Voltage: 230V AC\nFrequency: 50/60Hz'}
                className="w-full px-3.5 py-2.5 text-xs font-mono border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4E6E9] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {editingProduct && (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteProduct(editingProduct.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-700 border border-red-200 hover:bg-red-50 rounded-md transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A606A] border border-[#D4D7DC] hover:text-[#141619] rounded-md transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetCatalog();
                  setSavedNotice('Catalog restored to default uploaded inventory.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#5A606A] border border-[#D4D7DC] hover:text-[#141619] rounded-md transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#5A606A] hover:text-[#141619] transition-colors"
              >
                Close
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{editingProduct ? 'Save Changes' : 'Add Product'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
