import React from 'react';
import { useApp } from '../context/AppContext';
import { Building2, ShoppingBag, Cpu, ArrowUpRight, Sparkles, Layers, CheckCircle2 } from 'lucide-react';

export const QuickAccessCards: React.FC = () => {
  const { setCurrentView } = useApp();

  const handleCardClick = (view: any) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-8 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* CARD 1: TR GROUPS */}
        <div
          onClick={() => handleCardClick('about')}
          id="quick-card-tr-groups"
          className="group relative p-6 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/60 shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#161616] border border-white/5 flex items-center justify-center text-[#888888] group-hover:text-[#d4af37] group-hover:border-[#d4af37]/30 transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Parent Entity
            </span>
            <h3 className="text-xl font-heading font-black text-white group-hover:text-[#d4af37] transition-colors mt-1">
              TR GROUPS
            </h3>
            <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
              Business Ecosystem, Founder Vision, Noida 24-Warehouse Infrastructure & Corporate Hub.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-xs font-semibold text-[#d4af37] uppercase tracking-wider text-[11px]">
            <span>Explore Corporate</span>
          </div>
        </div>

        {/* CARD 2: EATOHUB */}
        <div
          onClick={() => handleCardClick('eatohub')}
          id="quick-card-eatohub"
          className="group relative p-6 rounded-2xl bg-[#111111] border border-[#d4af37]/40 hover:border-[#d4af37] shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#161616] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                Flagship Platform
              </span>
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
            </div>
            <h3 className="text-xl font-heading font-black text-white group-hover:text-[#d4af37] transition-colors mt-1">
              EATOHUB
            </h3>
            <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
              Food + Grocery + Everyday Essentials — Interactive Mobile Mockup & Experience.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-xs font-semibold text-[#d4af37] uppercase tracking-wider text-[11px]">
            <span>Discover Eatohub</span>
          </div>
        </div>

        {/* CARD 3: SERVICES */}
        <div
          onClick={() => handleCardClick('services')}
          id="quick-card-services"
          className="group relative p-6 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/60 shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#161616] border border-white/5 flex items-center justify-center text-[#888888] group-hover:text-[#d4af37] group-hover:border-[#d4af37]/30 transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#888888]">
              14 Enterprise Modules
            </span>
            <h3 className="text-xl font-heading font-black text-white group-hover:text-[#d4af37] transition-colors mt-1">
              SERVICES
            </h3>
            <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
              Business & Digital Solutions, Food/Grocery Tech, Logistics Dispatch & Consulting.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-xs font-semibold text-white group-hover:text-[#d4af37] uppercase tracking-wider text-[11px]">
            <span>View All 14 Services</span>
          </div>
        </div>

        {/* CARD 4: SHOP */}
        <div
          onClick={() => handleCardClick('shop')}
          id="quick-card-shop"
          className="group relative p-6 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/60 shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <div className="w-8 h-8 rounded-full bg-[#161616] border border-white/5 flex items-center justify-center text-[#888888] group-hover:text-[#d4af37] group-hover:border-[#d4af37]/30 transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#888888]">
              Live Marketplace
            </span>
            <h3 className="text-xl font-heading font-black text-white group-hover:text-[#d4af37] transition-colors mt-1">
              SHOP
            </h3>
            <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
              Products & Everyday Shopping with full working cart, coupons & demo checkout.
            </p>
          </div>
          <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-xs font-semibold text-white group-hover:text-[#d4af37] uppercase tracking-wider text-[11px]">
            <span>Enter Product Catalog</span>
          </div>
        </div>
      </div>
    </section>
  );
};
