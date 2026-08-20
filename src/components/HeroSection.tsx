import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Cpu, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Store,
  Layers
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <section className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-32 border-b border-white/10 bg-[#0a0a0a]">
      {/* Subtle Architectural Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#d4af37]/5 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Top Hierarchy Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#d4af37]/30 text-[#d4af37] text-[10px] font-semibold tracking-[0.25em] uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
            <span>OFFICIAL CORPORATE PORTAL & DIGITAL HEADQUARTERS</span>
          </div>

          {/* Company Title */}
          <h2 className="text-[11px] uppercase font-bold tracking-[0.35em] text-[#888888]">
            {OFFICIAL_INFO.companyName}
          </h2>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-[#f5f5f5] leading-[1.08]">
            Building Businesses.{' '}
            <span className="text-[#d4af37] italic font-serif-luxury font-normal block sm:inline">
              Creating Opportunities.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-sm sm:text-base lg:text-lg text-[#999999] leading-relaxed font-normal max-w-2xl mx-auto">
            A premier business ecosystem focused on technology, commerce, dark-store fulfillment, logistics, and scalable infrastructure.
          </p>

          {/* Ecosystem Connection Ribbon */}
          <div className="p-3.5 rounded-2xl bg-[#111111] border border-white/10 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-[#cccccc] shadow-2xl max-w-2xl mx-auto">
            <div className="flex items-center gap-1.5 font-bold text-[#d4af37] uppercase tracking-wider">
              <Building2 className="w-4 h-4 text-[#d4af37]" />
              <span>TR GROUPS</span>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-[#555555] hidden sm:inline" />
            <span className="text-[#777777] text-[10px] uppercase tracking-widest font-mono">Parent Group</span>
            <span className="text-[#555555]">→</span>
            <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
              <span>EATOHUB</span>
            </div>
            <span className="text-[#777777] text-[10px] uppercase tracking-widest font-mono">Flagship Consumer Platform</span>
          </div>

          {/* 3 Main Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <button
              onClick={() => {
                setCurrentView('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              id="hero-btn-tr-groups"
              className="px-6 py-3.5 rounded-xl bg-[#141414] hover:bg-[#1a1a1a] text-white font-medium text-xs uppercase tracking-widest border border-white/10 hover:border-[#d4af37]/50 shadow-lg flex items-center gap-2 transition-all cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Explore TR Groups</span>
              <ChevronRight className="w-3.5 h-3.5 text-[#888888]" />
            </button>

            <button
              onClick={() => {
                setCurrentView('eatohub');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              id="hero-btn-eatohub"
              className="px-6 py-3.5 rounded-xl bg-[#1a1a1a] hover:bg-[#222222] text-[#d4af37] font-bold text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 border border-[#d4af37]/40 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Explore Eatohub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                setCurrentView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              id="hero-btn-shop-now"
              className="px-7 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#d4af37]/15 flex items-center gap-2 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Shop Now</span>
            </button>
          </div>
        </div>

        {/* Strategic Operational Pillars */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all group">
            <div className="w-9 h-9 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center mb-3 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Truck className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">24-Warehouse Network</h4>
            <p className="text-[11px] text-[#888888] mt-1.5 leading-relaxed">Distributed micro-nodes across Noida & Expressway corridor.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all group">
            <div className="w-9 h-9 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center mb-3 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Food & Essentials</h4>
            <p className="text-[11px] text-[#888888] mt-1.5 leading-relaxed">Unified multi-category consumer e-commerce on Eatohub.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all group">
            <div className="w-9 h-9 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center mb-3 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Cpu className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">14 Venture Services</h4>
            <p className="text-[11px] text-[#888888] mt-1.5 leading-relaxed">Enterprise digital solutions, dark-store tech & advisory.</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all group">
            <div className="w-9 h-9 rounded-xl bg-[#161616] border border-white/10 flex items-center justify-center mb-3 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a0a0a] transition-all">
              <Store className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Partner Ecosystem</h4>
            <p className="text-[11px] text-[#888888] mt-1.5 leading-relaxed">Collaborative scale for restaurants, retailers & EV fleets.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
