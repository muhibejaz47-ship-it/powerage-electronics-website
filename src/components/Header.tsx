import React, { useState } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { PageRoute } from '../types/catalog';
import { COMPANY, buildWhatsAppUrl, DEFAULT_INQUIRY_MESSAGE } from '../data/company';
import { WhatsAppIcon, InstagramIcon } from './Icons';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'brands', label: 'Our Brands' },
  { id: 'projects', label: 'Our Projects' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [waMenuOpen, setWaMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
    setWaMenuOpen(false);
  };

  return (
    <>
      {/* Top Corporate Contact Bar — scrolls out naturally on mobile so sticky chrome stays compact */}
      <div className="bg-[#0F1012] text-neutral-200 border-b border-[#25282E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#34C759]" />
              <span className="text-neutral-400">WA 1:</span>
              <span className="font-mono tabular-nums">{COMPANY.phones.whatsapp1.display}</span>
            </a>
            <span className="hidden sm:inline text-neutral-600" aria-hidden="true">|</span>
            <a
              href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#34C759]" />
              <span className="text-neutral-400">WA 2:</span>
              <span className="font-mono tabular-nums">{COMPANY.phones.whatsapp2.display}</span>
            </a>
            <span className="hidden md:inline text-neutral-600" aria-hidden="true">|</span>
            <a
              href={COMPANY.phones.ptcl.telHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3 h-3 text-[#C8102E]" />
              <span className="text-neutral-400">PTCL Landline:</span>
              <span className="font-mono tabular-nums">{COMPANY.phones.ptcl.display}</span>
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>{COMPANY.email}</span>
            </a>
            <span className="text-neutral-600" aria-hidden="true">|</span>
            <a
              href={COMPANY.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap shrink-0"
              aria-label="Follow PowerAge Electronics on Instagram"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#C8102E]" />
              <span>{COMPANY.social.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6">
          {/* Brand Zone: Official PowerAge Logo */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8102E]"
            aria-label="PowerAge Electronics — Home"
          >
            <img
              src={COMPANY.logoDark}
              alt="PowerAge Electronics Official Logo"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.id ||
                (item.id === 'products' && currentPage === 'product-detail');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#C8102E]'
                      : 'text-[#2B2F36] hover:text-[#141619]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8102E]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary Actions Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={COMPANY.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E4E6E9] text-[#141619] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors"
              aria-label="Instagram @Powerage_Lahore"
              title="Follow @Powerage_Lahore on Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <div className="relative hidden sm:block">
              <button
                onClick={() => setWaMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors whitespace-nowrap shrink-0"
                aria-expanded={waMenuOpen}
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Quote</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-90" />
              </button>

              {waMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setWaMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-[#E4E6E9] rounded-lg shadow-xl z-20 p-2 space-y-1">
                    <p className="px-3 pt-1.5 pb-1 text-[11px] font-medium text-[#5A606A]">
                      Select WhatsApp Line
                    </p>
                    <a
                      href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setWaMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#F6F7F8] text-sm text-[#141619] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <WhatsAppIcon className="w-4 h-4 text-[#14803C]" />
                        <span>WhatsApp 1</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#5A606A]">
                        {COMPANY.phones.whatsapp1.display}
                      </span>
                    </a>
                    <a
                      href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setWaMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-[#F6F7F8] text-sm text-[#141619] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <WhatsAppIcon className="w-4 h-4 text-[#14803C]" />
                        <span>WhatsApp 2</span>
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#5A606A]">
                        {COMPANY.phones.whatsapp2.display}
                      </span>
                    </a>
                    <div className="border-t border-[#E4E6E9] pt-1 mt-1">
                      <a
                        href={COMPANY.phones.ptcl.telHref}
                        className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-[#F6F7F8] text-xs text-[#5A606A] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-[#C8102E]" />
                          <span>PTCL Landline</span>
                        </span>
                        <span className="font-mono tabular-nums">
                          {COMPANY.phones.ptcl.display}
                        </span>
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E4E6E9] text-[#141619] hover:bg-[#F6F7F8] transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E4E6E9] shadow-lg">
            <nav className="px-4 py-3 flex flex-col divide-y divide-[#F1F2F4]">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  currentPage === item.id ||
                  (item.id === 'products' && currentPage === 'product-detail');
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`py-3 text-left text-base font-medium transition-colors ${
                      isActive ? 'text-[#C8102E]' : 'text-[#141619]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="px-4 py-4 bg-[#F6F7F8] border-t border-[#E4E6E9] space-y-2.5">
              <a
                href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-md bg-[#14803C] text-white text-sm font-semibold"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp 1</span>
                </span>
                <span className="font-mono text-xs">{COMPANY.phones.whatsapp1.display}</span>
              </a>
              <a
                href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-md bg-[#141619] text-white text-sm font-semibold"
              >
                <span className="inline-flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp 2</span>
                </span>
                <span className="font-mono text-xs">{COMPANY.phones.whatsapp2.display}</span>
              </a>
              <a
                href={COMPANY.phones.ptcl.telHref}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-md border border-[#D4D7DC] bg-white text-[#141619] text-sm font-medium"
              >
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#C8102E]" />
                  <span>PTCL Landline</span>
                </span>
                <span className="font-mono text-xs">{COMPANY.phones.ptcl.display}</span>
              </a>
              <div className="flex items-center justify-between pt-2 text-xs text-[#5A606A]">
                <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>{COMPANY.email}</span>
                </a>
                <a
                  href={COMPANY.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#141619] font-medium"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#C8102E]" />
                  <span>{COMPANY.social.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
