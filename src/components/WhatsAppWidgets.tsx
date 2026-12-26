import React, { useState } from 'react';
import { Phone, X, Mail, MapPin } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl, DEFAULT_INQUIRY_MESSAGE } from '../data/company';
import { WhatsAppIcon, InstagramIcon } from './Icons';

interface DualWhatsAppProps {
  message?: string;
  layout?: 'row' | 'stack';
  compact?: boolean;
  onSelect?: () => void;
}

export function WhatsAppDualButtons({
  message = DEFAULT_INQUIRY_MESSAGE,
  layout = 'row',
  compact = false,
  onSelect,
}: DualWhatsAppProps) {
  const wa1 = buildWhatsAppUrl('whatsapp1', message);
  const wa2 = buildWhatsAppUrl('whatsapp2', message);

  return (
    <div
      className={`flex ${
        layout === 'stack' ? 'flex-col' : 'flex-col sm:flex-row'
      } gap-2.5`}
    >
      <a
        href={wa1}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSelect}
        className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 transition-colors bg-[#14803C] hover:bg-[#0F6830] text-white ${
          compact ? 'px-3.5 py-2 text-xs rounded-md' : 'px-5 py-2.5 text-sm rounded-md'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>WhatsApp 1 · {COMPANY.phones.whatsapp1.display}</span>
      </a>
      <a
        href={wa2}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSelect}
        className={`inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 transition-colors bg-[#141619] hover:bg-[#C8102E] text-white ${
          compact ? 'px-3.5 py-2 text-xs rounded-md' : 'px-5 py-2.5 text-sm rounded-md'
        }`}
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>WhatsApp 2 · {COMPANY.phones.whatsapp2.display}</span>
      </a>
    </div>
  );
}

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 w-[310px] sm:w-[340px] bg-white border border-[#E4E6E9] rounded-lg shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Contact PowerAge Electronics"
        >
          <div className="bg-[#141619] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-sm leading-tight">
                {COMPANY.name}
              </p>
              <p className="text-[11px] text-neutral-300 mt-0.5">
                Choose a WhatsApp or call line below
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1.5 text-neutral-300 hover:text-white rounded-md transition-colors"
              aria-label="Close contact menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-2.5">
            <a
              href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-md bg-[#14803C] hover:bg-[#0F6830] text-white text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp 1</span>
              </span>
              <span className="font-mono text-xs tabular-nums">
                {COMPANY.phones.whatsapp1.display}
              </span>
            </a>

            <a
              href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-md bg-[#141619] hover:bg-[#262A30] text-white text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp 2</span>
              </span>
              <span className="font-mono text-xs tabular-nums">
                {COMPANY.phones.whatsapp2.display}
              </span>
            </a>

            <a
              href={COMPANY.phones.ptcl.telHref}
              className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-md border border-[#E4E6E9] hover:border-[#141619] text-[#141619] text-sm font-medium transition-colors"
            >
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C8102E]" />
                <span>PTCL Landline</span>
              </span>
              <span className="font-mono text-xs tabular-nums">
                {COMPANY.phones.ptcl.display}
              </span>
            </a>

            <div className="pt-2 border-t border-[#E4E6E9] flex items-center justify-between text-xs text-[#5A606A]">
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#C8102E] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{COMPANY.email}</span>
              </a>
              <a
                href={COMPANY.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C8102E] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
            <p className="text-[11px] text-[#5A606A] flex items-start gap-1.5 leading-snug">
              <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C8102E]" />
              <span>{COMPANY.fullAddress}</span>
            </p>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2.5 bg-[#14803C] hover:bg-[#0F6830] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14803C]"
        aria-expanded={open}
        aria-label="Open WhatsApp contact options"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <WhatsAppIcon className="w-5 h-5" />
        )}
        <span className="hidden sm:inline whitespace-nowrap">
          {open ? 'Close' : 'WhatsApp Us'}
        </span>
      </button>
    </div>
  );
}
