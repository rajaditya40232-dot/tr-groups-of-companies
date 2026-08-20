import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShoppingBag, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  ArrowUp, 
  ShieldCheck, 
  Heart,
  ExternalLink
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const Footer: React.FC = () => {
  const { setCurrentView } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navTo = (view: any) => {
    setCurrentView(view);
    scrollToTop();
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 text-[#888888] text-xs" id="corporate-footer">
      {/* Top Branding & Fast Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Corporate Brand & Founder Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37] flex items-center justify-center font-heading font-black text-[#0a0a0a] text-base shadow-lg shadow-[#d4af37]/20">
                TR
              </div>
              <div>
                <span className="font-heading font-black text-lg tracking-tight text-white block">
                  {OFFICIAL_INFO.companyName}
                </span>
                <span className="text-[9px] text-[#d4af37] font-mono uppercase tracking-[0.25em] block">
                  Parent Group & Eatohub Ecosystem
                </span>
              </div>
            </div>

            <p className="text-[#999999] leading-relaxed max-w-sm">
              Empowering consumers and merchants through unified multi-category commerce, 14 corporate digital services, and a planned 24-warehouse node distribution grid in Noida.
            </p>

            {/* Founder Info Box */}
            <div className="p-4 rounded-2xl bg-[#111111] border border-white/10 space-y-2 max-w-sm">
              <div className="flex items-center justify-between text-white font-bold">
                <span>{OFFICIAL_INFO.founderName}</span>
                <span className="text-[#d4af37] text-[10px] font-mono uppercase tracking-wider">Founder & Owner</span>
              </div>
              <p className="text-[#888888] flex items-center gap-1.5 text-[11px]">
                <GraduationCap className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>BBA (2025) — MIT Meerut</span>
              </p>
              <div className="pt-1.5 flex flex-col gap-1 text-[11px] text-[#cccccc]">
                <a href={`tel:${OFFICIAL_INFO.founderPhone.replace(/\s+/g, '')}`} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-[#d4af37]" />
                  <span>{OFFICIAL_INFO.founderPhone}</span>
                </a>
                <a href={`mailto:${OFFICIAL_INFO.founderEmail}`} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 truncate">
                  <Mail className="w-3 h-3 text-[#d4af37]" />
                  <span className="truncate">{OFFICIAL_INFO.founderEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white uppercase tracking-[0.2em] text-xs">
              Corporate & Vision
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navTo('home')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Home Hub
                </button>
              </li>
              <li>
                <button onClick={() => navTo('about')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  About Group & Founder
                </button>
              </li>
              <li>
                <button onClick={() => navTo('services')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  14 Business Ventures
                </button>
              </li>
              <li>
                <button onClick={() => navTo('warehouses')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  24 Warehouse Grid (Noida)
                </button>
              </li>
              <li>
                <button onClick={() => navTo('careers')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Careers & Hiring
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Eatohub Platform */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-[#d4af37] uppercase tracking-[0.2em] text-xs">
              Eatohub Platform
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => navTo('eatohub')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Discover Eatohub
                </button>
              </li>
              <li>
                <button onClick={() => navTo('shop')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Food, Grocery & Essentials
                </button>
              </li>
              <li>
                <button onClick={() => navTo('order-tracking')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Live Order Tracker
                </button>
              </li>
              <li>
                <button onClick={() => navTo('partners')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Restaurant & Store Onboarding
                </button>
              </li>
              <li>
                <button onClick={() => navTo('partners')} className="hover:text-[#d4af37] transition-colors cursor-pointer">
                  Electric Fleet Courier Sign-Up
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Legal & Office */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-white uppercase tracking-[0.2em] text-xs">
              Office & Governance
            </h4>
            <div className="space-y-2 text-[#888888] leading-relaxed">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Sector 62 Institutional Belt, Noida, Uttar Pradesh 201301</span>
              </p>
              <p className="text-[10px] text-[#666666] pt-2 border-t border-white/5">
                Notice: All warehouse visuals on this platform represent planned architectural layout specifications.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#666666] text-[11px]">
          <div>
            <p>© {new Date().getFullYear()} {OFFICIAL_INFO.companyName}. All rights reserved. Powered by Eatohub Platform.</p>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => navTo('about')} className="hover:text-[#d4af37] cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => navTo('about')} className="hover:text-[#d4af37] cursor-pointer">Terms of Commerce</button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[#141414] hover:bg-[#202020] text-[#cccccc] flex items-center gap-1 transition-colors cursor-pointer border border-white/5"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-[#d4af37]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
