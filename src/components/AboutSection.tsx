import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  Target, 
  Cpu, 
  Users, 
  Truck, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Globe2
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const AboutSection: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="about-tr-groups">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Building2 className="w-3.5 h-3.5" />
            <span>Corporate Heritage & Foundation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            About TR Groups of Companies
          </h2>
          <p className="text-sm sm:text-base text-[#888888] leading-relaxed">
            TR Groups of Companies is a multi-sector enterprise dedicated to building scalable business ecosystems, technology-driven digital platforms, and high-density fulfillment networks.
          </p>
        </div>

        {/* 2-Column Overview & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#111111] border border-white/10 space-y-4 shadow-2xl">
              <h3 className="text-lg sm:text-xl font-heading font-black text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
                Company Overview & Business Philosophy
              </h3>
              <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                Founded with a mission to create scalable commercial opportunities and modern digital solutions, TR Groups operates as an umbrella business group headquartered in Noida / Delhi NCR. The organization combines technology development, commercial consultation, physical logistics infrastructure, and consumer commerce platforms.
              </p>
              <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                Our business philosophy centers on structural efficiency, digital agility, and sustainable regional value creation. By controlling critical nodes in supply chain fulfillment and digital touchpoints, we bridge the gap between regional merchants and modern consumers.
              </p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#161616] flex items-center justify-center text-[#d4af37] border border-white/5">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Technology Focus</h4>
                <p className="text-[11px] text-[#888888] leading-relaxed">
                  Building proprietary dark-store software, high-speed ordering engines, and automated order dispatch systems.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#161616] flex items-center justify-center text-[#d4af37] border border-white/5">
                  <Users className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Customer & Partner Focus</h4>
                <p className="text-[11px] text-[#888888] leading-relaxed">
                  Empowering local restaurants, grocery distributors, and retail partners with transparent onboarding and fast settlements.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#161616] flex items-center justify-center text-[#d4af37] border border-white/5">
                  <Truck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Operational Infrastructure</h4>
                <p className="text-[11px] text-[#888888] leading-relaxed">
                  Anchored by a structured 24-warehouse node footprint in Noida for rapid localized storage and micro-fulfillment.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 space-y-2">
                <div className="w-8 h-8 rounded-lg bg-[#161616] flex items-center justify-center text-[#d4af37] border border-white/5">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Future Expansion</h4>
                <p className="text-[11px] text-[#888888] leading-relaxed">
                  Strategic blueprints for multi-city expansion across NCR, institutional logistics, and companion mobile apps.
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Badge & Quick Corporate Stats */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#111111] border border-[#d4af37]/30 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#d4af37] flex items-center justify-center text-[#0a0a0a] font-heading font-black text-xl shadow-lg shadow-[#d4af37]/20">
                  TR
                </div>
                <div>
                  <h4 className="font-heading font-black text-base text-white tracking-wide">TR GROUPS OF COMPANIES</h4>
                  <p className="text-[10px] text-[#d4af37] font-mono uppercase tracking-widest">Corporate Snapshot</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center justify-between">
                  <span className="text-[#888888]">Founder & Owner:</span>
                  <span className="text-white font-bold">{OFFICIAL_INFO.founderName}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center justify-between">
                  <span className="text-[#888888]">Primary Geography:</span>
                  <span className="text-white font-bold">{OFFICIAL_INFO.area}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center justify-between">
                  <span className="text-[#888888]">Logistics Backbone:</span>
                  <span className="text-[#d4af37] font-bold">{OFFICIAL_INFO.infrastructure}</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center justify-between">
                  <span className="text-[#888888]">Flagship Consumer Brand:</span>
                  <span className="text-white font-bold">Eatohub</span>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center justify-between">
                  <span className="text-[#888888]">Corporate Tagline:</span>
                  <span className="text-[#dddddd] font-serif-luxury italic">"{OFFICIAL_INFO.tagline}"</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => {
                    setCurrentView('warehouses');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-[#d4af37] hover:underline flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                >
                  <span>View 24 Warehouse Grid</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    setCurrentView('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-xs font-semibold text-[#888888] hover:text-white cursor-pointer uppercase tracking-wider"
                >
                  Contact Desk
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
