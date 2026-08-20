import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Code2, 
  Truck, 
  ShieldCheck, 
  TrendingUp, 
  Globe,
  Cpu,
  ShoppingBag,
  Utensils,
  Store,
  Briefcase,
  Megaphone,
  Award,
  CheckCircle,
  Sliders,
  Users,
  Headphones,
  X,
  Send,
  Workflow,
  PackageCheck
} from 'lucide-react';
import { ServiceItem } from '../types';

const renderServiceIcon = (iconName: string, className = "w-6 h-6 text-[#d4af37]") => {
  switch (iconName) {
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'ShoppingBag': return <ShoppingBag className={className} />;
    case 'Utensils': return <Utensils className={className} />;
    case 'Store': return <Store className={className} />;
    case 'Truck': return <Truck className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Megaphone': return <Megaphone className={className} />;
    case 'Award': return <Award className={className} />;
    case 'CheckCircle': return <CheckCircle className={className} />;
    case 'Sliders': return <Sliders className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Headphones': return <Headphones className={className} />;
    default: return <Sparkles className={className} />;
  }
};

export const ServicesSection: React.FC = () => {
  const { services, showToast } = useApp();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      showToast(`Inquiry for "${selectedService?.title}" submitted to TR Groups Business Desk!`, 'success');
      setIsSubmitting(false);
      setSelectedService(null);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryNotes('');
    }, 600);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="services-section">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Layers className="w-3.5 h-3.5" />
            <span>Corporate Solutions & Enterprise Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            BUSINESS VENTURES & SERVICES
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            TR Groups of Companies delivers 14 specialized commercial capabilities spanning digital software, dark-store fulfillment grids, supply chain consulting, and fleet logistics.
          </p>
        </div>

        {/* 14 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(services || []).map((srv) => {
            const displayBenefits = srv.benefits || (srv as any).features || [];
            return (
              <div
                key={srv.id}
                onClick={() => setSelectedService(srv)}
                id={`service-card-${srv.id}`}
                className="p-6 rounded-3xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 shadow-xl transition-all flex flex-col justify-between cursor-pointer group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-xl bg-[#0a0a0a] border border-white/10 group-hover:scale-105 transition-transform flex items-center justify-center">
                      {renderServiceIcon(srv.iconName || '')}
                    </span>
                    <span className="text-[10px] font-mono uppercase font-bold text-[#888888] bg-[#0a0a0a] px-2 py-0.5 rounded border border-white/5">
                      {srv.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-heading font-bold text-white group-hover:text-[#d4af37] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#888888] mt-1.5 leading-relaxed line-clamp-2">
                      {srv.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {displayBenefits.slice(0, 3).map((feat: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#cccccc]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-[#d4af37] group-hover:text-[#e2c25d]">
                  <span>Request Commercial Scope</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Service Detail & Inquiry Modal */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/85 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#0a0a0a] text-[#888888] hover:text-white border border-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#0a0a0a] border border-white/10">
                    {renderServiceIcon(selectedService.iconName, "w-7 h-7 text-[#d4af37]")}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-[#d4af37]">{selectedService.category}</span>
                    <h3 className="text-xl font-heading font-black text-white">{selectedService.title}</h3>
                  </div>
                </div>
                {selectedService.tagline && (
                  <p className="text-xs font-semibold text-[#d4af37]/90 pt-1">
                    {selectedService.tagline}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-[#cccccc] leading-relaxed pt-1">
                  {selectedService.description}
                </p>
              </div>

              {/* Benefits & Inclusions */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#888888] uppercase tracking-wider">Key Capabilities & Inclusions:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#cccccc]">
                  {(selectedService.benefits || (selectedService as any).features || []).map((f: string, i: number) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables & Workflow */}
              {selectedService.deliverables && selectedService.deliverables.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#888888] uppercase tracking-wider flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Commercial Deliverables:</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#cccccc]">
                    {selectedService.deliverables.map((d: string, i: number) => (
                      <div key={i} className="p-2 rounded-lg bg-[#0a0a0a] border border-white/5 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Inquiry Form */}
              <form onSubmit={handleInquirySubmit} className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/10 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Request Proposal / Consultation:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name / Business"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Your Phone / WhatsApp"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Project specifications or requirements..."
                  value={inquiryNotes}
                  onChange={(e) => setInquiryNotes(e.target.value)}
                  className="w-full bg-[#161616] text-xs text-white p-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Sending Request...' : 'Submit Inquiry to Founder Desk'}</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
