import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  GraduationCap, 
  Building2, 
  HelpCircle, 
  ChevronDown, 
  CheckCircle2, 
  Sparkles, 
  User
} from 'lucide-react';
import { OFFICIAL_INFO, FAQ_ITEMS } from '../data/mockData';

export const ContactSection: React.FC = () => {
  const { submitContactMessage, showToast } = useApp() as any;
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formTopic, setFormTopic] = useState('General Business Inquiry');
  const [formMessage, setFormMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formMessage) {
      if (showToast) showToast('Please fill all mandatory fields', 'error');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      if (submitContactMessage) {
        submitContactMessage({
          name: formName,
          phone: formPhone,
          email: formEmail,
          company: formCompany || 'Independent / Individual',
          subject: formTopic,
          message: formMessage
        });
      }
      setIsSending(false);
      setFormName('');
      setFormPhone('');
      setFormEmail('');
      setFormCompany('');
      setFormMessage('');
    }, 600);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="contact-section">
      <div className="space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Channels & Executive Office</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            CONTACT & CORPORATE DESK
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Connect directly with the Founder's Office, Commercial Partnerships, or Customer Support.
          </p>
        </div>

        {/* Contact Information & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Official Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Founder Office Card */}
            <div className="p-6 rounded-3xl bg-[#111111] border border-[#d4af37]/30 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#d4af37] text-[#0a0a0a] flex items-center justify-center font-heading font-black text-xl shadow-lg">
                  AR
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#d4af37]">Founder & Owner Profile</span>
                  <h3 className="text-lg font-heading font-bold text-white">{OFFICIAL_INFO.founderName}</h3>
                  <p className="text-xs text-[#888888] flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>BBA (2025) — MIT Meerut</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/5 text-xs">
                <div className="flex items-center gap-3 text-[#cccccc]">
                  <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <a href={`tel:${OFFICIAL_INFO.founderPhone.replace(/\s+/g, '')}`} className="hover:text-[#d4af37] transition-colors font-medium">
                    {OFFICIAL_INFO.founderPhone}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-[#cccccc]">
                  <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <a href={`mailto:${OFFICIAL_INFO.founderEmail}`} className="hover:text-[#d4af37] transition-colors font-medium truncate">
                    {OFFICIAL_INFO.founderEmail}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-[#cccccc]">
                  <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{OFFICIAL_INFO.headquartersAddress}</span>
                </div>

                <div className="flex items-center gap-3 text-[#cccccc]">
                  <Clock className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>24/7 Digital Platform & 8:00 AM – 11:00 PM Node Fulfillment</span>
                </div>
              </div>
            </div>

            {/* Quick Support Hotlines */}
            <div className="p-6 rounded-3xl bg-[#111111] border border-white/10 space-y-3 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Specialized Inquiries:</h4>
              <div className="space-y-2 text-[#888888]">
                <p>• <strong>Merchant & Cloud Kitchen Partnerships:</strong> partners@eatohub.in</p>
                <p>• <strong>Warehouse Land / Node Leasing:</strong> realestate@trgroups.in</p>
                <p>• <strong>Corporate / Media Desk:</strong> media@trgroups.in</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                Send Direct Message
              </span>
              <h3 className="text-xl sm:text-2xl font-heading font-black text-white mt-0.5">
                How can we assist your business or household?
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Verma"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="vikram@example.com"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#cccccc] block mb-1">Inquiry Category</label>
                  <select
                    value={formTopic}
                    onChange={(e) => setFormTopic(e.target.value)}
                    className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="General Business Inquiry">General Business Inquiry</option>
                    <option value="Restaurant / Merchant Onboarding">Restaurant / Merchant Onboarding</option>
                    <option value="Grocery Supplier Partnership">Grocery Supplier Partnership</option>
                    <option value="Warehouse Real Estate Leasing">Warehouse Real Estate Leasing</option>
                    <option value="Fleet Courier Recruitment">Fleet Courier Recruitment</option>
                    <option value="Founder Advisory / Consultation">Founder Advisory / Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#cccccc] block mb-1">Your Message or Proposal *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your inquiry, order queries, or business collaboration details..."
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  className="w-full bg-[#0a0a0a] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                id="btn-submit-contact-form"
                className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isSending ? 'Transmitting Message...' : 'Send Message to TR Groups'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="space-y-6 pt-10 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Got Questions?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              FREQUENTLY ASKED QUESTIONS
            </h3>
            <p className="text-xs sm:text-sm text-[#888888]">
              Clear answers regarding TR Groups, Eatohub marketplace, and our Noida warehouse network.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#111111] border border-white/10 hover:border-white/20 transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-white">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 text-[#d4af37] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-white/5 text-xs sm:text-sm text-[#cccccc] leading-relaxed animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
