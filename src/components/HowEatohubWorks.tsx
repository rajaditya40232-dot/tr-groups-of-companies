import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  MapPin, 
  Compass, 
  CheckSquare, 
  ShoppingBag, 
  CreditCard, 
  ShieldCheck, 
  Truck, 
  Clock, 
  CheckCircle2, 
  ArrowRight,
  PackageCheck
} from 'lucide-react';

export const HowEatohubWorks: React.FC = () => {
  const { setCurrentView } = useApp();

  const steps = [
    {
      number: '01',
      title: 'Choose Your Location',
      desc: 'Set your sector or residential cluster in Noida / Delhi NCR to connect to the nearest warehouse node.',
      icon: MapPin,
      color: 'amber'
    },
    {
      number: '02',
      title: 'Explore Food, Grocery & Essentials',
      desc: 'Browse multi-category menus, fresh farm produce, pantry staples, and daily home essentials in one interface.',
      icon: Compass,
      color: 'emerald'
    },
    {
      number: '03',
      title: 'Select Products',
      desc: 'Inspect detailed nutrition, portion weights, dietary veg/non-veg tags, and origin warehouse transparency.',
      icon: CheckSquare,
      color: 'blue'
    },
    {
      number: '04',
      title: 'Add to Cart',
      desc: 'Combine restaurant dishes and household groceries in a single unified basket without separate checkouts.',
      icon: ShoppingBag,
      color: 'purple'
    },
    {
      number: '05',
      title: 'Seamless Checkout',
      desc: 'Review delivery address, contactless preferences, and apply privilege discount promo codes (e.g. WELCOME50).',
      icon: CheckCircle2,
      color: 'teal'
    },
    {
      number: '06',
      title: 'Select Payment Mode',
      desc: 'Pay instantly via UPI QR, Cards, NetBanking, or select Cash on Delivery in our secure payment gateway.',
      icon: CreditCard,
      color: 'amber'
    },
    {
      number: '07',
      title: 'Order Confirmed',
      desc: 'Instant digital invoice generated with unique Order ID and routed to the nearest Noida dark store.',
      icon: ShieldCheck,
      color: 'emerald'
    },
    {
      number: '08',
      title: 'Safe Insulated Delivery',
      desc: 'Items packed in temperature-safe insulated containers and dispatched with electric fleet riders.',
      icon: Truck,
      color: 'cyan'
    },
    {
      number: '09',
      title: 'Track Your Order',
      desc: 'Follow the 6-stage fulfillment milestone timeline from preparation to final doorstep handover in real-time.',
      icon: Clock,
      color: 'rose'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="how-eatohub-works">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Clock className="w-3.5 h-3.5" />
            <span>Frictionless 9-Stage Customer Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight">
            HOW EATOHUB WORKS
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            From discovering your favorite dish or grocery item to doorstep handover in minutes.
          </p>
        </div>

        {/* 9-Step Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/40 shadow-lg relative flex flex-col justify-between group transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-[#d4af37] group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono font-black text-2xl text-[#333333] group-hover:text-[#d4af37] transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-[#d4af37] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#888888] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Bar */}
        <div className="p-6 rounded-2xl bg-[#111111] border border-[#d4af37]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-white">Ready to experience seamless shopping?</h4>
            <p className="text-xs text-[#888888] mt-0.5">Explore our live catalog, add products to cart, and test our demo checkout.</p>
          </div>
          <button
            onClick={() => {
              setCurrentView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center gap-2 transition-all shrink-0 cursor-pointer shadow-lg"
          >
            <span>Start Shopping on Eatohub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
