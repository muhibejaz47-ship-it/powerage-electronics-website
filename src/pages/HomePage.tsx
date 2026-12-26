import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  Building2,
  Phone,
  Zap,
  MapPin,
  Mail,
} from 'lucide-react';
import { Product, PageRoute, CategoryId } from '../types/catalog';
import { CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';
import { COMPANY, buildWhatsAppUrl, DEFAULT_INQUIRY_MESSAGE } from '../data/company';
import { ProductCard } from '../components/ProductCard';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';
import { InstagramIcon, WhatsAppIcon } from '../components/Icons';

interface HomePageProps {
  products: Product[];
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (catId: CategoryId) => void;
  onSelectBrand: (brandName: string) => void;
  onViewProduct: (product: Product) => void;
}

export function HomePage({
  products,
  onNavigate,
  onSelectCategory,
  onSelectBrand,
  onViewProduct,
}: HomePageProps) {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative bg-[#0F1012] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#E5384F] tracking-wide mb-3">
                {COMPANY.name} · {COMPANY.city}
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.08] tracking-tight text-white max-w-2xl">
                Total Power Solutions for Industry, Data Centers & Homes.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                Supplying Industrial & Domestic UPS systems, Online UPS, Servo
                Voltage Stabilizers, Line Conditioners, Solar Systems, VRLA
                Batteries, Automatic Transfer Switches (ATS), and PDUs from
                Temple Road, Lahore.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Explore Product Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#14803C] hover:bg-[#0F6830] rounded-md transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-neutral-200 border border-[#32363E] hover:border-white hover:text-white rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Contact Office</span>
                </button>
              </div>
            </div>

            {/* Hero Dominant Focal Visual: Authentic Exhibition & Product Display */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-lg overflow-hidden border border-[#2A2D33] bg-[#181A1E] flex-1 min-h-[320px] lg:min-h-[420px]">
                <SafeImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.05_PM_c35001b9.jpeg"
                  alt="PowerAge Electronics Warrior Series, Superior Series, PVR-SW Stabilizers and Online UPS exhibition display"
                  loading="eager"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                  <p className="text-xs font-medium text-neutral-200">
                    Showroom & Exhibition Lineup
                  </p>
                  <p className="font-display font-bold text-base text-white mt-0.5">
                    Warrior Series 20–50kVA · Superior Series · Online UPS
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Contact Strip directly underneath Hero */}
          <div className="mt-12 pt-6 border-t border-[#262930] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            <a
              href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#34C759] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-neutral-400">WhatsApp Number 1</p>
                <p className="font-mono font-medium text-white group-hover:text-[#34C759] transition-colors tabular-nums">
                  {COMPANY.phones.whatsapp1.display}
                </p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <WhatsAppIcon className="w-5 h-5 text-[#34C759] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-neutral-400">WhatsApp Number 2</p>
                <p className="font-mono font-medium text-white group-hover:text-[#34C759] transition-colors tabular-nums">
                  {COMPANY.phones.whatsapp2.display}
                </p>
              </div>
            </a>

            <a href={COMPANY.phones.ptcl.telHref} className="group flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#C8102E] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-neutral-400">PTCL Landline</p>
                <p className="font-mono font-medium text-white group-hover:text-[#E5384F] transition-colors tabular-nums">
                  {COMPANY.phones.ptcl.display}
                </p>
              </div>
            </a>

            <a
              href={COMPANY.mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3"
            >
              <MapPin className="w-5 h-5 text-[#C8102E] mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-neutral-400">Lahore Office</p>
                <p className="text-white font-medium leading-snug group-hover:text-neutral-200">
                  Mian Chamber 3, Temple Road
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-[#C8102E]">
                About PowerAge Electronics
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141619] leading-tight">
                Dependable Electrical Protection Engineered for Pakistan’s Grid.
              </h2>
              <p className="text-base text-[#4B515A] leading-relaxed">
                Headquartered at Temple Road, Lahore, PowerAge Electronics delivers
                complete backup power, voltage regulation, and energy storage
                systems for factories, hospitals, IT server rooms, telecom
                facilities, commercial plazas, and residential homes.
              </p>
              <p className="text-base text-[#4B515A] leading-relaxed">
                From flagship POWERAGE servo stabilizers and online UPS systems to
                authentic APC, Eaton, Vertiv, Delta, RITAR, and Leoch equipment, we
                provide honest guidance, verified hardware, and responsive support
                across every installation scale.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8102E] hover:text-[#141619] transition-colors"
                >
                  <span>Read more about our company</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
                <SafeImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.10_PM__2__a254ccaa.jpeg"
                  alt="APC Smart-UPS Online LCD Unit"
                  className="w-full h-full object-cover object-top"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
                <SafeImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.15_PM_50401621.jpeg"
                  alt="POWERAGE Warrior Series 50kVA and 30kVA Stabilizers"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
                <SafeImage
                  src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.27.36_PM_9c3e132c.jpeg"
                  alt="APC Smart-UPS RT 5000 stock at PowerAge showroom"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-white p-3">
                <SafeImage
                  src="/assets/ritar-rt12120-clean.jpg"
                  alt="RITAR RT12120 VRLA Sealed Lead-Acid Battery"
                  className="w-full h-full object-contain"
                  containerClassName="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES (ALL 11) */}
      <section className="py-16 lg:py-20 bg-[#F6F7F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#C8102E] mb-2">
                Complete Product Range
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141619]">
                11 Specialized Power Categories
              </h2>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#C8102E] transition-colors whitespace-nowrap"
            >
              <span>Browse Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {CATEGORIES.map((category) => {
              const count = products.filter((p) =>
                p.categories.includes(category.id)
              ).length;
              return (
                <button
                  key={category.id}
                  onClick={() => onSelectCategory(category.id)}
                  className="group pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#141619] rounded-lg p-5 text-left flex flex-col h-full"
                >
                  <div className="flex items-center justify-between text-xs text-[#5A606A] mb-3">
                    <span className="font-mono font-medium text-[#C8102E] tabular-nums">
                      {category.indexLabel}
                    </span>
                    <span className="tabular-nums">
                      {count > 0
                        ? `${count} ${count === 1 ? 'listing' : 'listings'}`
                        : 'On inquiry'}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#141619] group-hover:text-[#C8102E] transition-colors leading-snug">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A606A] leading-relaxed line-clamp-3 flex-1">
                    {category.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141619] group-hover:text-[#C8102E] transition-colors">
                    <span>View Category</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 lg:py-20 bg-white border-y border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#C8102E] mb-2">
                Featured Inventory
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141619]">
                Core Power Protection Hardware
              </h2>
            </div>
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#141619] border border-[#D4D7DC] hover:border-[#141619] rounded-md transition-colors whitespace-nowrap"
            >
              <span>View All {products.length} Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BRANDS */}
      <section className="py-16 lg:py-20 bg-[#F6F7F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#C8102E] mb-2">
                Our Brands
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#141619]">
                Trusted Global & House Power Brands
              </h2>
            </div>
            <button
              onClick={() => onNavigate('brands')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#C8102E] transition-colors whitespace-nowrap"
            >
              <span>Explore All Brands</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BRANDS.map((brand) => {
              const count = products.filter(
                (p) => p.brand.toUpperCase() === brand.name.toUpperCase()
              ).length;
              return (
                <button
                  key={brand.id}
                  onClick={() => onSelectBrand(brand.name)}
                  className="group pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#C8102E] rounded-lg px-5 py-7 flex flex-col items-center justify-center text-center min-h-[124px]"
                >
                  <BrandMark brand={brand} size="md" />
                  <p className="mt-2.5 text-[11px] text-[#5A606A] leading-tight">
                    {count > 0 ? `${count} listed` : 'Inquire for stock'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE POWERAGE */}
      <section className="py-16 lg:py-20 bg-[#141619] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#E5384F] mb-2">
              Why Choose PowerAge Electronics
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Built on Engineering Integrity & Direct Support
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: 'Genuine Hardware Only',
                text: 'Every UPS, stabilizer, ATS, PDU, and battery is sourced transparently with authentic manufacturer labeling and original specifications.',
              },
              {
                icon: Building2,
                title: 'Industrial to Domestic Scale',
                text: 'Solutions ranging from 1000VA home and workstation protection to 50kVA three-phase stabilizers and industrial floor-standing UPS cabinets.',
              },
              {
                icon: Wrench,
                title: 'Direct Technical Guidance',
                text: 'Speak directly with our Temple Road, Lahore team for load sizing, battery bank pairing, phase configuration, and product availability.',
              },
              {
                icon: Zap,
                title: 'Multi-Brand Compatibility',
                text: 'Access POWERAGE, POWEREDGE, APC, EATON, VERTIV, Delta, RITAR, Leoch, and Stabimatic under one accountable roof.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="pt-6 border-t border-[#2E323B] space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#C8102E]" strokeWidth={1.75} />
                  <h3 className="font-display font-bold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTAGRAM & SOCIAL MEDIA SECTION */}
      <section className="py-16 bg-white border-b border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#C8102E]">
                <InstagramIcon className="w-4 h-4" />
                <span>{COMPANY.social.instagramHandle}</span>
              </div>
              <h2 className="font-display font-bold text-3xl text-[#141619]">
                Follow Our Latest Arrivals & Power Installations on Instagram
              </h2>
              <p className="text-base text-[#5A606A] leading-relaxed">
                See newly arrived UPS cabinets, battery shipments, voltage
                stabilizer demos, and exhibition updates straight from our Lahore
                showroom.
              </p>
              <div className="pt-2">
                <a
                  href={COMPANY.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#141619] hover:bg-[#C8102E] rounded-md transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Follow Us on Instagram</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-3">
              {[
                {
                  src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.05_PM_c35001b9.jpeg',
                  alt: 'Exhibition display by PowerAge Lahore',
                },
                {
                  src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.09_PM__1__07ea34c8.jpeg',
                  alt: 'APC NetShelter Rack ATS unit',
                },
                {
                  src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.27.36_PM_9c3e132c.jpeg',
                  alt: 'APC Smart-UPS RT 5000 stock',
                },
              ].map((img) => (
                <a
                  key={img.src}
                  href={COMPANY.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group aspect-square rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]"
                >
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    containerClassName="w-full h-full"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONTACT & WHATSAPP CALL-TO-ACTION */}
      <section className="py-16 bg-[#F6F7F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E4E6E9] rounded-lg p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-semibold text-[#C8102E]">
                Direct Sales & Technical Inquiries
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#141619]">
                Need Sizing Help or Pricing for Your Facility?
              </h2>
              <p className="text-sm sm:text-base text-[#5A606A]">
                Reach either WhatsApp line for instant product availability, or
                call our PTCL landline in Lahore.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-[#141619]">
                <a
                  href={COMPANY.phones.ptcl.telHref}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-[#C8102E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C8102E]" />
                  <span>PTCL Landline: </span>
                  <span className="font-mono tabular-nums">
                    {COMPANY.phones.ptcl.display}
                  </span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-1.5 font-medium hover:text-[#C8102E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C8102E]" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
            </div>

            <div className="shrink-0">
              <WhatsAppDualButtons layout="stack" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
