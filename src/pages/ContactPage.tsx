import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, ExternalLink } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl, DEFAULT_INQUIRY_MESSAGE } from '../data/company';
import { WhatsAppIcon, InstagramIcon } from '../components/Icons';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('UPS / Power Backup Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and message.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    setError('');
    setSubmitted(true);

    // Save locally so the submission is retained for reference
    try {
      const existing = JSON.parse(
        localStorage.getItem('powerage_inquiries') || '[]'
      );
      existing.unshift({
        id: Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('powerage_inquiries', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  const formattedInquiryMessage = `Hello PowerAge Electronics,\nName: ${name}\nPhone: ${phone}${
    email ? `\nEmail: ${email}` : ''
  }\nTopic: ${subject}\nMessage: ${message}`;

  return (
    <div className="bg-[#F6F7F8]">
      {/* Banner */}
      <section className="bg-[#0F1012] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#E5384F] mb-2">
            Contact Us
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Get in Touch With PowerAge Electronics
          </h1>
          <p className="mt-3 text-base text-neutral-300 max-w-2xl">
            Visit our Lahore office on Temple Road, call our PTCL landline, or
            message either WhatsApp line directly for product details and pricing.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Direct Contact Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <a
            href={buildWhatsAppUrl('whatsapp1', DEFAULT_INQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#14803C] rounded-lg p-6 space-y-2.5 block"
          >
            <WhatsAppIcon className="w-6 h-6 text-[#14803C]" />
            <p className="text-xs font-semibold text-[#5A606A]">WhatsApp Number 1</p>
            <p className="font-mono font-bold text-lg text-[#141619] tabular-nums">
              {COMPANY.phones.whatsapp1.display}
            </p>
            <p className="text-xs font-semibold text-[#14803C]">
              Open WhatsApp Chat →
            </p>
          </a>

          <a
            href={buildWhatsAppUrl('whatsapp2', DEFAULT_INQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#14803C] rounded-lg p-6 space-y-2.5 block"
          >
            <WhatsAppIcon className="w-6 h-6 text-[#14803C]" />
            <p className="text-xs font-semibold text-[#5A606A]">WhatsApp Number 2</p>
            <p className="font-mono font-bold text-lg text-[#141619] tabular-nums">
              {COMPANY.phones.whatsapp2.display}
            </p>
            <p className="text-xs font-semibold text-[#14803C]">
              Open WhatsApp Chat →
            </p>
          </a>

          <a
            href={COMPANY.phones.ptcl.telHref}
            className="pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#C8102E] rounded-lg p-6 space-y-2.5 block"
          >
            <Phone className="w-6 h-6 text-[#C8102E]" />
            <p className="text-xs font-semibold text-[#5A606A]">PTCL Landline</p>
            <p className="font-mono font-bold text-lg text-[#141619] tabular-nums">
              {COMPANY.phones.ptcl.display}
            </p>
            <p className="text-xs font-semibold text-[#C8102E]">
              Click to Call Office →
            </p>
          </a>

          <a
            href={`mailto:${COMPANY.email}`}
            className="pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#C8102E] rounded-lg p-6 space-y-2.5 block"
          >
            <Mail className="w-6 h-6 text-[#C8102E]" />
            <p className="text-xs font-semibold text-[#5A606A]">Email Address</p>
            <p className="font-display font-bold text-base text-[#141619] break-all">
              {COMPANY.email}
            </p>
            <p className="text-xs font-semibold text-[#C8102E]">
              Send Email Inquiry →
            </p>
          </a>
        </div>

        {/* Form + Office Location & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-6 bg-white border border-[#E4E6E9] rounded-lg p-6 sm:p-8">
            <h2 className="font-display font-bold text-2xl text-[#141619] mb-2">
              Send an Inquiry
            </h2>
            <p className="text-sm text-[#5A606A] mb-6">
              Submit your requirements below and forward them directly via either
              WhatsApp line or email for the fastest response.
            </p>

            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="flex items-start gap-3 p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-700" />
                  <div>
                    <p className="font-semibold text-sm">
                      Thank you, {name}. Your inquiry is ready to send.
                    </p>
                    <p className="text-xs mt-1 text-emerald-800">
                      For instant confirmation from our Lahore sales desk, click
                      below to send your pre-filled inquiry on WhatsApp or email.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl('whatsapp1', formattedInquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#14803C] hover:bg-[#0F6830] text-white text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp 1 ({COMPANY.phones.whatsapp1.display})</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl('whatsapp2', formattedInquiryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#141619] hover:bg-[#C8102E] text-white text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp 2 ({COMPANY.phones.whatsapp2.display})</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                      subject
                    )}&body=${encodeURIComponent(formattedInquiryMessage)}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-[#D4D7DC] hover:border-[#141619] text-[#141619] text-sm font-semibold transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C8102E]" />
                    <span>Open in Email ({COMPANY.email})</span>
                  </a>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs font-semibold text-[#C8102E] hover:underline"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="px-4 py-2.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#141619] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#141619] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="03XX-XXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#141619] mb-1.5"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#141619] mb-1.5"
                    >
                      Inquiry Category
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md bg-white focus:outline-none focus:border-[#C8102E]"
                    >
                      <option>UPS / Power Backup Inquiry</option>
                      <option>Voltage Stabilizer / Line Conditioner</option>
                      <option>VRLA / Gel Batteries</option>
                      <option>ATS / PDU Rack Equipment</option>
                      <option>Solar Panels / Inverters</option>
                      <option>Industrial Project Quotation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#141619] mb-1.5"
                  >
                    Message / Load Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Share the product name, model, required capacity (kVA/Ah), or installation details..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#D4D7DC] rounded-md focus:outline-none focus:border-[#C8102E]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors"
                >
                  Prepare & Send Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Location, Address & Google Maps */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E4E6E9] rounded-lg p-6 sm:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-[#C8102E] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display font-bold text-xl text-[#141619]">
                    Lahore Head Office & Showroom
                  </h2>
                  <p className="mt-1 text-base text-[#4B515A] leading-relaxed">
                    {COMPANY.addressLine1}
                    <br />
                    {COMPANY.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={COMPANY.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#141619] border border-[#D4D7DC] hover:border-[#141619] rounded-md transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                </a>
                <a
                  href={COMPANY.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#141619] hover:bg-[#C8102E] rounded-md transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>Follow {COMPANY.social.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#E4E6E9] rounded-lg overflow-hidden h-[340px]">
              <iframe
                title="PowerAge Electronics Temple Road Lahore Location"
                src={COMPANY.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
