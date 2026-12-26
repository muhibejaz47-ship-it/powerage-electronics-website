import React from 'react';
import { Phone, Mail, MapPin, PlusCircle } from 'lucide-react';
import { PageRoute, CategoryId } from '../types/catalog';
import { COMPANY, buildWhatsAppUrl, DEFAULT_INQUIRY_MESSAGE } from '../data/company';
import { CATEGORIES } from '../data/categories';
import { WhatsAppIcon, InstagramIcon } from './Icons';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (catId: CategoryId) => void;
  onOpenCatalogManager: () => void;
}

export function Footer({
  onNavigate,
  onSelectCategory,
  onOpenCatalogManager,
}: FooterProps) {
  return (
    <footer className="bg-[#0F1012] text-neutral-300 border-t border-[#22252B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              onClick={() => onNavigate('home')}
              className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E]"
              aria-label="PowerAge Electronics Home"
            >
              <img
                src={COMPANY.logoLight}
                alt="PowerAge Electronics"
                className="h-9 w-auto object-contain"
              />
            </button>
            <p className="text-sm font-semibold text-white tracking-wide">
              {COMPANY.name} — {COMPANY.tagline}
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Supplying industrial and domestic UPS systems, voltage stabilizers,
              solar energy solutions, VRLA batteries, ATS, PDUs, and precision power
              conditioning equipment from Temple Road, Lahore.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={COMPANY.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#32363E] text-white hover:border-[#C8102E] hover:bg-[#C8102E] text-xs font-semibold transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Follow {COMPANY.social.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['about', 'About Us'],
                  ['products', 'Products'],
                  ['brands', 'Our Brands'],
                  ['projects', 'Our Projects'],
                  ['contact', 'Contact Us'],
                ] as [PageRoute, string][]
              ).map(([route, label]) => (
                <li key={route}>
                  <button
                    onClick={() => onNavigate(route)}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-[#22252B]">
                <button
                  onClick={onOpenCatalogManager}
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#C8102E] transition-colors text-xs font-medium"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Manage Catalog</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Product Categories
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-neutral-400 hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="text-[#C8102E] hover:text-red-400 font-medium text-xs transition-colors"
                >
                  View all 11 categories →
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3.5 text-sm">
            <h3 className="font-display font-bold text-sm text-white mb-4">
              Contact Lahore Office
            </h3>
            <a
              href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#34C759] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">WhatsApp 1</p>
                <p className="font-mono tabular-nums">{COMPANY.phones.whatsapp1.display}</p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#34C759] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">WhatsApp 2</p>
                <p className="font-mono tabular-nums">{COMPANY.phones.whatsapp2.display}</p>
              </div>
            </a>

            <a
              href={COMPANY.phones.ptcl.telHref}
              className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">PTCL Landline</p>
                <p className="font-mono tabular-nums">{COMPANY.phones.ptcl.display}</p>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">Email</p>
                <p>{COMPANY.email}</p>
              </div>
            </a>

            <a
              href={COMPANY.mapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-neutral-300 hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-neutral-500">Location</p>
                <p className="leading-snug">
                  {COMPANY.addressLine1}
                  <br />
                  {COMPANY.addressLine2}
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#22252B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.city} · {COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
