import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShoppingBag, 
  Utensils, 
  Store, 
  Package, 
  Truck, 
  Building2, 
  Smartphone, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers,
  Clock,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { EatohubAppMockup } from './EatohubAppMockup';

export const EatohubShowcase: React.FC = () => {
  const { setCurrentView, navigateToShopCategory } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="eatohub-showcase">
      <div className="space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Eatohub — A TR Groups Platform</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            DISCOVER EATOHUB
          </h2>

          <p className="text-base sm:text-lg font-medium text-[#d4af37]">
            Food, Grocery & Everyday Essentials — All in One Platform
          </p>

          <p className="text-xs sm:text-sm text-[#888888] leading-relaxed max-w-2xl mx-auto">
            Eatohub brings restaurant dining, farm-fresh groceries, and daily household essentials under a single unified digital roof, powered by TR Groups' Noida warehouse grid.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setCurrentView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider shadow-xl flex items-center gap-2 transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop All Products</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('eatohub-app-mockup-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-xl bg-[#161616] hover:bg-[#202020] text-white font-semibold text-xs uppercase tracking-wider border border-white/10 hover:border-[#d4af37]/40 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-[#d4af37]" />
              <span>Try Interactive App Mockup</span>
            </button>
          </div>
        </div>

        {/* ONE PLATFORM. MANY NEEDS. Visual Matrix */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#d4af37]">
              Unified Consumer Ecosystem
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white mt-1">
              ONE PLATFORM. MANY NEEDS.
            </h3>
            <p className="text-xs sm:text-sm text-[#888888] mt-2">
              Explore how seven core pillars connect seamlessly inside the Eatohub consumer application.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 text-center">
            {/* 1. Food */}
            <div 
              onClick={() => navigateToShopCategory('food')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🍔
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Food</h4>
              <p className="text-[10px] text-[#888888] mt-1">Meals & Snacks</p>
            </div>

            {/* 2. Grocery */}
            <div 
              onClick={() => navigateToShopCategory('grocery')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🛒
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Grocery</h4>
              <p className="text-[10px] text-[#888888] mt-1">Fresh Farm & Dairy</p>
            </div>

            {/* 3. Essentials */}
            <div 
              onClick={() => navigateToShopCategory('essentials')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🏠
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Essentials</h4>
              <p className="text-[10px] text-[#888888] mt-1">Home & Personal</p>
            </div>

            {/* 4. Delivery */}
            <div 
              onClick={() => setCurrentView('order-tracking')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                📦
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Delivery</h4>
              <p className="text-[10px] text-[#888888] mt-1">Contactless Fleet</p>
            </div>

            {/* 5. Warehouses */}
            <div 
              onClick={() => setCurrentView('warehouses')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🏬
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Warehouses</h4>
              <p className="text-[10px] text-[#888888] mt-1">24 Noida Nodes</p>
            </div>

            {/* 6. Partners */}
            <div 
              onClick={() => setCurrentView('partners')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                🤝
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">Partners</h4>
              <p className="text-[10px] text-[#888888] mt-1">Merchants & Fleets</p>
            </div>

            {/* 7. Digital Platform */}
            <div 
              onClick={() => setCurrentView('eatohub')}
              className="p-4 rounded-2xl bg-[#0e0e0e] border border-white/5 hover:border-[#d4af37]/40 hover:bg-[#161616] transition-all cursor-pointer group col-span-2 sm:col-span-1"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-[#161616] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                📱
              </div>
              <h4 className="text-xs font-bold text-white mt-2 group-hover:text-[#d4af37] transition-colors">App & Web</h4>
              <p className="text-[10px] text-[#888888] mt-1">Instant Checkout</p>
            </div>
          </div>
        </div>

        {/* WHY EATOHUB? SECTION */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#d4af37]">
              Consumer & Merchant Value
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              WHY EATOHUB?
            </h3>
            <p className="text-xs sm:text-sm text-[#888888]">
              Engineered to eliminate multi-app fatigue and elevate the daily shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#161616] text-[#d4af37] flex items-center justify-center mb-3 border border-white/5">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">All Categories in One</h4>
              <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
                Order dinner from your favorite restaurant, get fresh vegetables for tomorrow, and restock home supplies in a single checkout.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#161616] text-[#d4af37] flex items-center justify-center mb-3 border border-white/5">
                <Building2 className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Warehouse Backed</h4>
              <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
                Stocked through TR Groups' 24-warehouse node distribution grid in Noida, guaranteeing freshness and zero inventory phantom stock.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#161616] text-[#d4af37] flex items-center justify-center mb-3 border border-white/5">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Prompt & Safe Delivery</h4>
              <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
                Temperature-safe insulation bags and electric delivery fleet dispatch ensuring hot food stays hot and groceries stay chilled.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#161616] text-[#d4af37] flex items-center justify-center mb-3 border border-white/5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Frictionless Multi-Payment</h4>
              <p className="text-xs text-[#888888] mt-1.5 leading-relaxed">
                Seamless UPI, instant dynamic QR, Cards, NetBanking, and Cash on Delivery with transparent order confirmation and real-time tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Mobile App Mockup Suite */}
        <div id="eatohub-app-mockup-section">
          <EatohubAppMockup />
        </div>
      </div>
    </section>
  );
};
