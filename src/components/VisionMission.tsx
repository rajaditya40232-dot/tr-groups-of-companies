import React from 'react';
import { Target, Compass, Sparkles, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const VisionMission: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="vision-mission-section">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Compass className="w-3 h-3 text-[#d4af37]" />
            <span>Guiding Principles & Direction</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            Vision & Mission
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            The foundational pillars shaping the strategic evolution of TR Groups of Companies and Eatohub.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* VISION CARD */}
          <div className="p-8 rounded-3xl bg-[#111111] border border-[#d4af37]/30 hover:border-[#d4af37]/60 shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#d4af37]">
                Our Long-Term Aspiration
              </span>
              <h3 className="text-2xl font-heading font-black text-white">
                Company Vision
              </h3>
              <p className="text-base sm:text-lg text-[#dddddd] leading-relaxed font-serif-luxury italic">
                "{OFFICIAL_INFO.vision}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5">
                <span className="font-bold text-[#d4af37] block uppercase text-[11px] tracking-wider">Scalable Systems</span>
                <span className="text-[#888888] text-[11px]">Architected for exponential regional expansion.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5">
                <span className="font-bold text-[#d4af37] block uppercase text-[11px] tracking-wider">Opportunity Creation</span>
                <span className="text-[#888888] text-[11px]">Enabling merchant livelihoods & consumer ease.</span>
              </div>
            </div>
          </div>

          {/* MISSION CARD */}
          <div className="p-8 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/40 shadow-2xl relative overflow-hidden flex flex-col justify-between transition-all">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-white/10 flex items-center justify-center text-[#d4af37]">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-[#888888]">
                Our Daily Execution Focus
              </span>
              <h3 className="text-2xl font-heading font-black text-white">
                Company Mission
              </h3>
              <p className="text-base sm:text-lg text-[#dddddd] leading-relaxed font-serif-luxury italic">
                "{OFFICIAL_INFO.mission}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5">
                <span className="font-bold text-white block uppercase text-[11px] tracking-wider">Digital Solutions</span>
                <span className="text-[#888888] text-[11px]">Modern, reliable web & inventory technology.</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5">
                <span className="font-bold text-white block uppercase text-[11px] tracking-wider">Seamless Experience</span>
                <span className="text-[#888888] text-[11px]">Frictionless food, grocery & essential delivery.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
