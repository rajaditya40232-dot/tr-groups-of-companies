import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, ShoppingBag, ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Layers, Plus } from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const OurCompanies: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="our-companies-section">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Building2 className="w-3.5 h-3.5" />
            <span>Corporate Holdings & Ventures</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            Our Companies
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Current established entities and active platform brands within the TR Groups of Companies portfolio.
          </p>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* COMPANY 1: TR GROUPS OF COMPANIES */}
          <div className="p-8 rounded-3xl bg-[#111111] border border-[#d4af37]/30 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-[#d4af37] flex items-center justify-center text-[#0a0a0a] font-heading font-black text-2xl shadow-xl shadow-[#d4af37]/20">
                  TR
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-[#161616] text-[#d4af37] border border-[#d4af37]/30">
                  Parent Business Group
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-black text-white">
                  TR GROUPS OF COMPANIES
                </h3>
                <p className="text-[11px] font-mono text-[#d4af37] mt-1 uppercase tracking-wider">
                  Industry: Business Ecosystem, Digital Solutions & Infrastructure
                </p>
                <p className="text-xs sm:text-sm text-[#888888] mt-3 leading-relaxed">
                  The central governing holding organization led by Aditya Raj, managing corporate governance, technological platform architecture, and a 24-warehouse node distribution grid in Noida.
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#cccccc]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>14 Corporate Business & Digital Services</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>24-Warehouse Logistics Node Grid (Noida/NCR)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>Founder Office & Commercial Advisory</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-wider">Status: Active & Expanding</span>
              <button
                onClick={() => {
                  setCurrentView('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-xl bg-[#161616] hover:bg-[#222222] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
            </div>
          </div>

          {/* COMPANY 2: EATOHUB */}
          <div className="p-8 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/50 shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all">
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl bg-[#161616] border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] font-heading font-black text-2xl shadow-xl">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-[#161616] text-[#d4af37] border border-[#d4af37]/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Flagship Platform</span>
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-black text-white">
                  EATOHUB
                </h3>
                <p className="text-[11px] font-mono text-[#d4af37] mt-1 uppercase tracking-wider">
                  Industry: Food, Grocery & Everyday Essentials Commerce
                </p>
                <p className="text-xs sm:text-sm text-[#888888] mt-3 leading-relaxed">
                  Eatohub is the flagship consumer platform powered by TR Groups. It unifies restaurant dining orders, farm-fresh grocery shopping, and daily essentials with fast doorstep delivery.
                </p>
              </div>

              <div className="space-y-2 text-xs text-[#cccccc]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>Unified Marketplace: Food + Grocery + Daily Essentials</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>Live Interactive Shopping & Tracking Interface</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>Onboarded Restaurant & FMCG Partner Ecosystem</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-wider">Status: Active Flagship</span>
              <button
                onClick={() => {
                  setCurrentView('eatohub');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Discover Eatohub</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Future Venture Incubator Slot */}
        <div className="p-6 rounded-2xl bg-[#111111] border border-dashed border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#d4af37]">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Future Ventures & Subsidiary Pipeline</h4>
              <p className="text-[11px] text-[#888888]">TR Express Fleet Logistics • Smart Dark-Store OS (In active planning & development)</p>
            </div>
          </div>
          <button
            onClick={() => {
              setCurrentView('partners');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl bg-[#161616] hover:bg-[#202020] text-xs font-medium text-white transition-colors shrink-0 border border-white/10 hover:border-[#d4af37]/40 cursor-pointer"
          >
            Partner With TR Groups
          </button>
        </div>
      </div>
    </section>
  );
};
