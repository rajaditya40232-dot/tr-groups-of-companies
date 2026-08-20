import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShoppingBag, 
  UtensilsCrossed, 
  Store, 
  Package, 
  Truck, 
  Users, 
  ChevronDown, 
  ArrowDown, 
  Sparkles, 
  Layers, 
  CheckCircle2 
} from 'lucide-react';

export const EcosystemDiagram: React.FC = () => {
  const { setCurrentView } = useApp();
  const [activeNode, setActiveNode] = useState<string>('eatohub');

  const nodes = [
    {
      id: 'parent',
      label: 'TR GROUPS OF COMPANIES',
      role: 'Parent Business Group & Corporate Foundation',
      icon: Building2,
      color: 'amber',
      description: 'Strategic governance, capital allocation, technology blueprinting, and overall ecosystem administration by Founder Aditya Raj.'
    },
    {
      id: 'ventures',
      label: 'Business Ventures & Digital Solutions',
      role: 'Enterprise Strategy & Technology Engine',
      icon: Layers,
      color: 'blue',
      description: '14 multi-disciplinary corporate services spanning digital web engineering, dark-store software, cloud infrastructure, and business consulting.'
    },
    {
      id: 'eatohub',
      label: 'EATOHUB (Flagship Platform)',
      role: 'Consumer Commerce & Marketplace Platform',
      icon: ShoppingBag,
      color: 'emerald',
      description: 'The premier consumer-facing gateway providing unified ordering for Food, Fresh Groceries, and Everyday Essentials.'
    },
    {
      id: 'categories',
      label: 'Food + Grocery + Everyday Essentials',
      role: 'Multi-Category Product Inventory',
      icon: UtensilsCrossed,
      color: 'teal',
      description: 'Curated catalogs from local restaurant kitchens, fresh farm produce, dairy, bakery, and household products.'
    },
    {
      id: 'partners',
      label: 'Restaurants • Grocery Stores • Retail Brands',
      role: 'Merchant & Supplier Ecosystem',
      icon: Store,
      color: 'purple',
      description: 'Empowered local merchants and brand suppliers seamlessly integrated via digital onboarding and instant order processing.'
    },
    {
      id: 'warehouses',
      label: '24-Warehouse Network (Noida)',
      role: 'Micro-Fulfillment & Cold Chain Infrastructure',
      icon: Package,
      color: 'amber',
      description: 'Strategic network of 24 micro-fulfillment dark stores and sort nodes across Noida and Expressway corridors for localized buffering.'
    },
    {
      id: 'delivery',
      label: 'Electric & Rapid Delivery Network',
      role: 'Last-Mile Transit & Dispatch Engine',
      icon: Truck,
      color: 'cyan',
      description: 'Smart dispatch routing algorithms matching orders to nearest available fleet riders for fast, contactless delivery.'
    },
    {
      id: 'customers',
      label: 'Delighted Customers & Households',
      role: 'End Consumer Community',
      icon: Users,
      color: 'emerald',
      description: 'Thousands of households across Noida / Delhi NCR receiving fresh meals, daily groceries, and essentials with live order tracking.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="ecosystem-diagram">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Layers className="w-3.5 h-3.5" />
            <span>Connected Business Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            The TR Groups Ecosystem
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            How parent governance, Eatohub digital technology, physical warehousing, and partner networks connect into one unified pipeline.
          </p>
        </div>

        {/* Interactive Flowchart */}
        <div className="max-w-4xl mx-auto space-y-4">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isSelected = activeNode === node.id;

            return (
              <React.Fragment key={node.id}>
                {/* Node Card */}
                <div
                  onClick={() => setActiveNode(node.id)}
                  id={`eco-node-${node.id}`}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#141414] border-[#d4af37]/60 shadow-xl ring-1 ring-[#d4af37]/30'
                      : 'bg-[#111111] border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#d4af37] text-[#0a0a0a]'
                          : 'bg-[#161616] text-[#d4af37] border border-white/10'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#666666]">
                            Layer 0{index + 1}
                          </span>
                          {node.id === 'eatohub' && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#161616] text-[#d4af37] border border-[#d4af37]/30">
                              Flagship Consumer Engine
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm sm:text-base font-heading font-black text-white tracking-tight">
                          {node.label}
                        </h4>
                        <p className="text-xs text-[#d4af37] font-medium">
                          {node.role}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs font-semibold text-[#888888] flex items-center gap-1 shrink-0">
                      <span className="hidden sm:inline text-[11px] uppercase tracking-wider">{isSelected ? 'Active' : 'Inspect'}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isSelected ? 'rotate-180 text-[#d4af37]' : ''}`} />
                    </div>
                  </div>

                  {/* Expanded Detail Panel */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-white/10 text-xs sm:text-sm text-[#999999] space-y-3 animate-fadeIn">
                      <p className="leading-relaxed">{node.description}</p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {node.id === 'eatohub' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentView('eatohub');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider cursor-pointer"
                          >
                            Explore Eatohub Showcase
                          </button>
                        )}
                        {node.id === 'warehouses' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentView('warehouses');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider cursor-pointer"
                          >
                            View 24 Warehouse Grid
                          </button>
                        )}
                        {node.id === 'partners' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentView('partners');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#161616] hover:bg-[#222222] text-[#d4af37] border border-[#d4af37]/40 font-bold text-xs uppercase tracking-wider cursor-pointer"
                          >
                            Partner With Us
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Connector Arrow */}
                {index < nodes.length - 1 && (
                  <div className="flex justify-center py-1">
                    <div className="w-7 h-7 rounded-full bg-[#111111] border border-white/10 flex items-center justify-center text-[#d4af37]">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
