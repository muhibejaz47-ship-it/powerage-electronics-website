import React, { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectItem } from '../types/catalog';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';

const PROJECT_CATEGORIES = [
  'All',
  'Exhibition & Showcase',
  'Industrial Supply',
  'Data Center & Rack Power',
  'Energy Storage',
] as const;

export function ProjectsPage() {
  const [filter, setFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<ProjectItem | null>(null);

  const visible =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#F6F7F8] min-h-[70vh]">
      <section className="bg-[#0F1012] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#E5384F] mb-2">
            Our Projects & Gallery
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Industrial Equipment, Showcases & Supply Gallery
          </h1>
          <p className="mt-3 text-base text-neutral-300 max-w-2xl leading-relaxed">
            Real photographs from our Lahore showroom, trade exhibitions,
            palletized industrial UPS dispatches, and enterprise rack power
            staging.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white border border-[#E4E6E9] text-[#2B2F36] hover:border-[#141619]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((item) => (
            <article
              key={item.id}
              className="group pa-card-lift bg-white border border-[#E4E6E9] hover:border-[#141619] rounded-lg overflow-hidden flex flex-col"
            >
              <button
                onClick={() => setLightboxItem(item)}
                className="block w-full aspect-[16/10] bg-[#141619] overflow-hidden text-left"
                aria-label={`Inspect photo for ${item.title}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  containerClassName="w-full h-full"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A606A] mb-2">
                  <span className="font-semibold text-[#C8102E]">
                    {item.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>

                <h2 className="font-display font-bold text-xl text-[#141619]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#4B515A] leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 pt-4 border-t border-[#F0F1F3] space-y-1 text-xs text-[#2B2F36]">
                  {item.details.map((d) => (
                    <li key={d}>· {d}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Project Inquiry Banner */}
        <div className="mt-14 bg-white border border-[#E4E6E9] rounded-lg p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-[#141619]">
              Planning an Industrial or Commercial Power Installation?
            </h2>
            <p className="text-sm text-[#5A606A] mt-1">
              Share your load requirements with our engineers on WhatsApp for tailored system sizing.
            </p>
          </div>
          <WhatsAppDualButtons message="Hello PowerAge Electronics, I would like to discuss a commercial/industrial power project." />
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div
            className="bg-[#141619] rounded-lg overflow-hidden max-w-4xl w-full border border-[#32363E]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2A2D33]">
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-neutral-400">
                  {lightboxItem.category} · {lightboxItem.location}
                </p>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                className="p-1.5 text-neutral-300 hover:text-white rounded-md"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-4 text-sm text-neutral-300">
              {lightboxItem.summary}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
