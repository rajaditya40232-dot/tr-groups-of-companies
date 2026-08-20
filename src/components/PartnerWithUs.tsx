import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Handshake, 
  Utensils, 
  Store, 
  Package, 
  Building, 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Send,
  Building2
} from 'lucide-react';
import { PartnerApplication } from '../types';

export const PartnerWithUs: React.FC = () => {
  const { submitPartnerApplication, showToast } = useApp() as any;

  const [partnerType, setPartnerType] = useState<PartnerApplication['partnerType']>('Restaurant');
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Noida');
  const [address, setAddress] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const partnerTypes: { id: PartnerApplication['partnerType']; title: string; desc: string; icon: any; color: string }[] = [
    {
      id: 'Restaurant',
      title: 'Restaurant Kitchen Partner',
      desc: 'List your cloud kitchen or dine-in restaurant on Eatohub with transparent commission and instant payout settlements.',
      icon: Utensils,
      color: 'amber'
    },
    {
      id: 'Grocery Store',
      title: 'Grocery & Supermarket Store',
      desc: 'Sell fresh produce, dairy, and FMCG packaged inventory to thousands of Noida households.',
      icon: Store,
      color: 'emerald'
    },
    {
      id: 'Retail Brand',
      title: 'Retail Brand / FMCG Supplier',
      desc: 'Distribute everyday essentials and household supplies directly via TR Groups warehouse nodes.',
      icon: Package,
      color: 'blue'
    },
    {
      id: 'Supplier',
      title: 'Warehouse Land / Property Owner',
      desc: 'Lease or partner your commercial premises (2,000 - 15,000 sq ft) for our 24-node expansion in Noida/NCR.',
      icon: Building,
      color: 'purple'
    },
    {
      id: 'Logistics & Fleet',
      title: 'Electric Fleet Delivery Partner',
      desc: 'Join our rapid courier fleet with flexible shifts, reliable trip payouts, and safety gear provided.',
      icon: Truck,
      color: 'cyan'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !ownerName || !phone) {
      if (showToast) showToast('Please fill all mandatory fields', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      if (submitPartnerApplication) {
        submitPartnerApplication({
          partnerType,
          businessName,
          ownerName,
          phone,
          email,
          city,
          address: address || 'Noida NCR',
          businessDescription: businessDescription || 'Partner onboarding request'
        });
      }
      setIsSubmitting(false);
      setBusinessName('');
      setOwnerName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setBusinessDescription('');
    }, 700);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="partners-section">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Handshake className="w-3.5 h-3.5" />
            <span>Commercial Onboarding & Ecosystem Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            PARTNER WITH TR GROUPS & EATOHUB
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Join a thriving network of merchants, warehouse operators, retail brands, and fleet partners across Noida and NCR.
          </p>
        </div>

        {/* Partner Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {partnerTypes.map((pt) => {
            const Icon = pt.icon;
            const isSelected = partnerType === pt.id;

            return (
              <div
                key={pt.id}
                onClick={() => setPartnerType(pt.id)}
                id={`partner-type-${pt.id}`}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#161616] border-[#d4af37] shadow-xl shadow-black/60 ring-1 ring-[#d4af37]/50'
                    : 'bg-[#111111] border-white/10 hover:border-white/20 hover:bg-[#141414]'
                }`}
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#d4af37] text-[#0a0a0a] font-bold' : 'bg-[#0a0a0a] text-[#d4af37] border border-white/5'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-heading font-bold text-white leading-snug">{pt.title}</h3>
                  <p className="text-[11px] text-[#888888] leading-relaxed">{pt.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-bold">
                  <span className={isSelected ? 'text-[#d4af37]' : 'text-[#666666]'}>
                    {isSelected ? '✓ Selected' : 'Select Category'}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? 'text-[#d4af37]' : 'text-[#666666]'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Partner Onboarding Application Form */}
        <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              Commercial Partnership Application
            </span>
            <h3 className="text-xl sm:text-2xl font-heading font-black text-white mt-1">
              Apply to Partner as: {partnerTypes.find(p => p.id === partnerType)?.title}
            </h3>
            <p className="text-xs text-[#888888] mt-1">
              Our merchant relations & corporate development team will review your application within 24 business hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Business / Entity / Fleet Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Handi Kitchens, Sector 62"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Contact Person / Owner *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Sharma"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="rajesh@business.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">City / Region</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#cccccc] block mb-1">Proposal / Business Details</label>
              <textarea
                rows={3}
                placeholder="Mention cuisine specialties, daily orders, retail SKU catalogue, warehouse area, or fleet vehicle type..."
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            {/* Merchant Guarantee Banner */}
            <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 flex items-center gap-3 text-xs text-[#cccccc]">
              <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0" />
              <span>Direct onboarding with zero initial listing charge and standard same-week vendor payout cycles.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              id="btn-submit-partner-app"
              className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting Application...' : 'Submit Partnership Application'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
