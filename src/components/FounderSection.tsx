import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Building, 
  Award, 
  Quote, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  MapPin
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const FounderSection: React.FC = () => {
  const { setCurrentView } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="founder-section">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#d4af37]/30 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <User className="w-3 h-3" />
            <span>Executive Leadership & Ownership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            Founder & Owner
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            The visionary leadership driving TR Groups of Companies and the Eatohub consumer ecosystem.
          </p>
        </div>

        {/* Founder Card & Profile */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left: Founder Avatar / Graphic Badge */}
            <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-[#d4af37] p-1 shadow-2xl shadow-[#d4af37]/15">
                  <div className="w-full h-full rounded-[22px] bg-[#0a0a0a] flex flex-col items-center justify-center p-4 border border-[#d4af37]/40">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-[#d4af37]">AR</span>
                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#666666] mt-1">Founder Profile</span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-[#d4af37] text-[#0a0a0a] shadow-lg" title="Verified Founder Profile">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-heading font-black text-white">
                  {OFFICIAL_INFO.founderName}
                </h3>
                <p className="text-xs uppercase font-bold tracking-widest text-[#d4af37] mt-1">
                  {OFFICIAL_INFO.founderTitle} — {OFFICIAL_INFO.companyName}
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161616] border border-white/5 text-[#cccccc] text-[11px]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>BBA (2025) — MIT Meerut</span>
                </div>
              </div>

              {/* Founder Contact Buttons */}
              <div className="flex flex-col w-full max-w-xs gap-2 pt-2 text-xs">
                <a
                  href={`tel:${OFFICIAL_INFO.founderPhone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#161616] hover:bg-[#202020] text-white font-medium border border-white/10 hover:border-[#d4af37]/40 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>{OFFICIAL_INFO.founderPhone}</span>
                </a>
                <a
                  href={`mailto:${OFFICIAL_INFO.founderEmail}`}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#161616] hover:bg-[#202020] text-white font-medium border border-white/10 hover:border-[#d4af37]/40 transition-colors truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span className="truncate">{OFFICIAL_INFO.founderEmail}</span>
                </a>
              </div>
            </div>

            {/* Right: Leadership Message & Vision Narrative */}
            <div className="lg:col-span-8 space-y-6 lg:border-l lg:border-white/10 lg:pl-8">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#d4af37] text-[11px] font-bold uppercase tracking-[0.2em] font-mono">
                  <Quote className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Founder's Message & Core Philosophy</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-serif-luxury italic text-[#f5f5f5] leading-snug">
                  "Empowering commerce and communities begins with building robust, resilient foundation infrastructure."
                </h4>
                <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                  As the founder of TR Groups of Companies, my driving mission is to architect an interconnected business ecosystem where technology and logistics empower everyday consumers, local merchants, and expanding enterprises alike.
                </p>
                <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                  With our flagship consumer platform <strong className="text-white">Eatohub</strong>, we are combining food, fresh grocery, and daily essential shopping into one frictionless experience, backed by a planned 24-warehouse node distribution grid in Noida / Delhi NCR.
                </p>
              </div>

              {/* Leadership Commitments */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Technological Autonomy</h5>
                    <p className="text-[11px] text-[#888888] mt-0.5">Proprietary architecture for orders, fulfillment, and partner management.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Local Merchant First</h5>
                    <p className="text-[11px] text-[#888888] mt-0.5">Transparent commercial partnerships for restaurants and retail brands.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Execution Discipline</h5>
                    <p className="text-[11px] text-[#888888] mt-0.5">Structured operations across warehouse nodes and courier staging.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Regional Economic Scale</h5>
                    <p className="text-[11px] text-[#888888] mt-0.5">Creating direct employment and business opportunities across NCR.</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => {
                    setCurrentView('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Connect with Founder's Office</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
