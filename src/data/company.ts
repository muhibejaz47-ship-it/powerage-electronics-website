export const COMPANY = {
  name: 'PowerAge Electronics',
  shortName: 'PowerAge',
  tagline: 'Total Power Solutions',
  email: 'Lahore@powerage.co',
  addressLine1: 'Block No. 10, Mian Chamber 3,',
  addressLine2: 'Temple Road, Lahore, Pakistan.',
  fullAddress: 'Block No. 10, Mian Chamber 3, Temple Road, Lahore, Pakistan.',
  city: 'Lahore, Pakistan',
  logoDark: '/assets/powerage-logo-dark.png',
  logoLight: '/assets/powerage-logo-light.png',
  phones: {
    whatsapp1: {
      label: 'WhatsApp 1',
      display: '03004139423',
      formatted: '+92 300 4139423',
      telHref: 'tel:+923004139423',
      waBase: 'https://wa.me/923004139423',
    },
    whatsapp2: {
      label: 'WhatsApp 2',
      display: '03110255517',
      formatted: '+92 311 0255517',
      telHref: 'tel:+923110255517',
      waBase: 'https://wa.me/923110255517',
    },
    ptcl: {
      label: 'PTCL Landline',
      display: '04236309423',
      formatted: '042-36309423',
      telHref: 'tel:+924236309423',
    },
  },
  social: {
    instagramHandle: '@Powerage_Lahore',
    instagramUrl: 'https://www.instagram.com/Powerage_Lahore/',
  },
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Mian%20Chamber%20Temple%20Road%20Lahore%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Block+No.+10,+Mian+Chamber+3,+Temple+Road,+Lahore,+Pakistan',
};

export function buildWhatsAppUrl(
  line: 'whatsapp1' | 'whatsapp2',
  message: string
): string {
  const base = COMPANY.phones[line].waBase;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryMessage(
  productName: string,
  brand?: string,
  model?: string
): string {
  const details = [
    brand ? `Brand: ${brand}` : '',
    model && !model.toLowerCase().includes('not specified') ? `Model: ${model}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  if (details) {
    return `Hello PowerAge Electronics, I am interested in this product: ${productName} (${details}). Please share details and availability.`;
  }
  return `Hello PowerAge Electronics, I am interested in ${productName}. Please share details and availability.`;
}

export const DEFAULT_INQUIRY_MESSAGE =
  'Hello PowerAge Electronics, I am interested in your power solutions. Please share product details and availability.';
