import React from 'react';
import { ArrowRight, Target, Compass, Factory, Home } from 'lucide-react';
import { PageRoute } from '../types/catalog';
import { COMPANY } from '../data/company';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppDualButtons } from '../components/WhatsAppWidgets';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Dark Page Banner */}
      <section className="bg-[#0F1012] text-white py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#E5384F] mb-2">
            About Us
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight max-w-3xl">
            Powering Critical Operations & Everyday Reliability Across Pakistan.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            {COMPANY.name} — {COMPANY.tagline}. Operating from{' '}
            {COMPANY.fullAddress}
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-white border-b border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display font-bold text-3xl text-[#141619]">
              Our Experience & Expertise
            </h2>
            <p className="text-base text-[#4B515A] leading-relaxed">
              PowerAge Electronics serves industrial facilities, corporate
              offices, healthcare centers, telecom networks, IT server rooms, and
              households across Lahore and nationwide with dependable power
              backup and voltage regulation systems.
            </p>
            <p className="text-base text-[#4B515A] leading-relaxed">
              Our team works hands-on with floor-standing industrial UPS
              cabinets, double-conversion rack/tower online UPS systems,
              three-phase copper-coil voltage stabilizers, precision servo line
              conditioners, automatic transfer switches (ATS), PDUs, solar
              solutions, and VRLA / Multiple Gel battery banks.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#A60D25] rounded-md transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#141619] border border-[#D4D7DC] hover:border-[#141619] rounded-md transition-colors"
              >
                <span>View Our Projects</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/10] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
              <SafeImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.28.05_PM_c35001b9.jpeg"
                alt="PowerAge Electronics product exhibition booth"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
              <SafeImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.27.47_PM_51a94a5b.jpeg"
                alt="Floor-standing industrial UPS cabinet"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E4E6E9] bg-[#F3F4F6]">
              <SafeImage
                src="/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.27.44_PM_80e8faa0.jpeg"
                alt="Three-phase copper-coil voltage stabilizer cabinet"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#F6F7F8] border-b border-[#E4E6E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E4E6E9] rounded-lg p-8 space-y-4">
            <Target className="w-7 h-7 text-[#C8102E]" strokeWidth={1.75} />
            <h2 className="font-display font-bold text-2xl text-[#141619]">
              Our Mission
            </h2>
            <p className="text-base text-[#4B515A] leading-relaxed">
              To deliver genuine, properly engineered power protection and energy
              storage systems backed by transparent technical guidance—helping
              businesses eliminate costly downtime and helping families stay
              safely powered.
            </p>
          </div>

          <div className="bg-white border border-[#E4E6E9] rounded-lg p-8 space-y-4">
            <Compass className="w-7 h-7 text-[#C8102E]" strokeWidth={1.75} />
            <h2 className="font-display font-bold text-2xl text-[#141619]">
              Our Vision
            </h2>
            <p className="text-base text-[#4B515A] leading-relaxed">
              To be Pakistan’s most trusted partner for total industrial and
              domestic power solutions—uniting flagship POWERAGE engineering
              with globally respected brands under one accountable team.
            </p>
          </div>
        </div>
      </section>

      {/* Industrial vs Domestic Power Solutions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-[#141619] mb-10">
            Industrial & Domestic Power Solutions
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border border-[#E4E6E9] rounded-lg p-8 space-y-4">
              <Factory className="w-7 h-7 text-[#C8102E]" strokeWidth={1.75} />
              <h3 className="font-display font-bold text-2xl text-[#141619]">
                Industrial & Enterprise Power
              </h3>
              <p className="text-sm sm:text-base text-[#4B515A] leading-relaxed">
                Engineered for continuous-duty factories, hospitals, banks,
                server racks, and telecom infrastructure where clean voltage and
                zero-transfer backup are non-negotiable.
              </p>
              <ul className="space-y-2 text-sm text-[#2B2F36] pt-2">
                <li>· Floor-standing Industrial UPS & Online Double-Conversion UPS</li>
                <li>· Three-phase Warrior Series Stabilizers (20kVA, 30kVA, 50kVA)</li>
                <li>· Copper-Coil Servo Power Conditioning Cabinets</li>
                <li>· NetShelter Rack ATS & High-Current PDU Distribution</li>
                <li>· High-Rate & Deep-Cycle VRLA Battery Banks</li>
              </ul>
            </div>

            <div className="border border-[#E4E6E9] rounded-lg p-8 space-y-4">
              <Home className="w-7 h-7 text-[#C8102E]" strokeWidth={1.75} />
              <h3 className="font-display font-bold text-2xl text-[#141619]">
                Domestic & Office Power
              </h3>
              <p className="text-sm sm:text-base text-[#4B515A] leading-relaxed">
                Quiet, efficient backup and voltage protection for homes,
                apartments, clinics, workstations, and retail stores across
                Lahore.
              </p>
              <ul className="space-y-2 text-sm text-[#2B2F36] pt-2">
                <li>· APC Smart-UPS 1500VA (SUA1500I) & Office UPS Units</li>
                <li>· POWERAGE Superior Series Stabilizers / Line Conditioners</li>
                <li>· Stabimatic SD-1000C Pure-Copper Servo Regulators</li>
                <li>· Smart Home Inverters & Solar Energy Solutions</li>
                <li>· Sealed Maintenance-Free Backup Batteries</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 bg-[#141619] text-white rounded-lg p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl text-white">
                Speak Directly With Our Lahore Team
              </h3>
              <p className="text-sm text-neutral-300 mt-1">
                {COMPANY.fullAddress} · PTCL Landline: {COMPANY.phones.ptcl.display}
              </p>
            </div>
            <WhatsAppDualButtons />
          </div>
        </div>
      </section>
    </div>
  );
}
