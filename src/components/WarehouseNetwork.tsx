import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Truck, 
  MapPin, 
  Layers, 
  Search, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Filter, 
  Info, 
  ChevronRight, 
  X,
  ShieldCheck,
  Package,
  Sparkles
} from 'lucide-react';
import { WarehouseNode } from '../types';
import { OFFICIAL_INFO } from '../data/mockData';

export const WarehouseNetwork: React.FC = () => {
  const { warehouses, selectedWarehouse, setSelectedWarehouse } = useApp();
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const zones = ['all', 'Noida Central', 'Noida Expressway', 'Greater Noida', 'Noida Phase II', 'Noida Extension'];
  const statuses = ['all', 'Operational Node', 'Hub in Setup', 'Planned Expansion'];

  const filteredWarehouses = warehouses.filter((wh) => {
    const matchesZone = selectedZone === 'all' || wh.zone === selectedZone;
    const matchesStatus = selectedStatus === 'all' || wh.status === selectedStatus;
    const matchesSearch = 
      wh.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wh.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wh.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wh.hubType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesZone && matchesStatus && matchesSearch;
  });

  const operationalCount = warehouses.filter((w) => w.status === 'Operational Node').length;
  const inSetupCount = warehouses.filter((w) => w.status === 'Hub in Setup').length;
  const plannedCount = warehouses.filter((w) => w.status === 'Planned Expansion').length;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="warehouses-section">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Truck className="w-3.5 h-3.5" />
            <span>Fulfillment Backbone & Logistics Grid</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            24-WAREHOUSE NETWORK — NOIDA
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            TR Groups and Eatohub operate across a strategically distributed 24-warehouse node grid across Noida, Greater Noida, and the Expressway corridor for rapid localized storage and micro-fulfillment.
          </p>

          {/* Conceptual Visual Notice */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#888888] text-xs">
            <Info className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>All facility images are labeled as <strong className="text-white">Conceptual Visuals</strong> representing node architecture.</span>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#111111] border border-white/5 text-center">
            <span className="text-3xl font-heading font-black text-white">24</span>
            <p className="text-[10px] text-[#888888] mt-1 uppercase font-bold tracking-wider">Total Warehouse Nodes</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111111] border border-[#d4af37]/30 text-center">
            <span className="text-3xl font-heading font-black text-[#d4af37]">{operationalCount}</span>
            <p className="text-[10px] text-[#d4af37] mt-1 uppercase font-bold tracking-wider">Operational Nodes</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111111] border border-white/10 text-center">
            <span className="text-3xl font-heading font-black text-white">{inSetupCount}</span>
            <p className="text-[10px] text-[#888888] mt-1 uppercase font-bold tracking-wider">Hubs in Active Setup</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#111111] border border-white/10 text-center">
            <span className="text-3xl font-heading font-black text-[#888888]">{plannedCount}</span>
            <p className="text-[10px] text-[#666666] mt-1 uppercase font-bold tracking-wider">Planned Expansions</p>
          </div>
        </div>

        {/* Filters & Search Control */}
        <div className="p-6 rounded-2xl bg-[#111111] border border-white/10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search sector (e.g. Sector 62, 132, Pari Chowk)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] text-sm text-white px-4 py-2.5 pl-10 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]/50"
              />
              <Search className="w-4 h-4 text-[#666666] absolute left-3.5 top-3" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-3 text-[#666666] hover:text-white cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Zone Pills */}
            <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
              <span className="text-xs text-[#666666] mr-1 font-semibold flex items-center gap-1">
                <Filter className="w-3 h-3" /> Zone:
              </span>
              {zones.map((zone) => (
                <button
                  key={zone}
                  onClick={() => setSelectedZone(zone)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedZone === zone
                      ? 'bg-[#d4af37] text-[#0a0a0a] shadow-md font-bold'
                      : 'bg-[#0a0a0a] text-[#888888] hover:text-white border border-white/5'
                  }`}
                >
                  {zone === 'all' ? 'All Zones' : zone}
                </button>
              ))}
            </div>
          </div>

          {/* Status Sub-Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5">
            <span className="text-xs text-[#666666] font-semibold">Status:</span>
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                  selectedStatus === status
                    ? 'bg-[#161616] text-[#d4af37] border border-[#d4af37]/40'
                    : 'text-[#666666] hover:text-white'
                }`}
              >
                {status === 'all' ? 'All Nodes' : status}
              </button>
            ))}
          </div>
        </div>

        {/* 24-Warehouse Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredWarehouses.map((wh) => (
            <div
              key={wh.id}
              onClick={() => setSelectedWarehouse(wh)}
              id={`wh-card-${wh.id}`}
              className="group relative rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Image Container with "Conceptual Visual" Badge */}
                <div className="relative h-44 overflow-hidden bg-[#0a0a0a]">
                  <img
                    src={wh.image}
                    alt={wh.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"></div>

                  {/* Mandated Conceptual Visual Badge */}
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#0a0a0a]/90 border border-white/10 text-[9px] font-mono font-bold text-[#d4af37] backdrop-blur-md uppercase">
                    Conceptual Visual
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-2.5 right-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      wh.status === 'Operational Node'
                        ? 'bg-[#d4af37] text-[#0a0a0a]'
                        : wh.status === 'Hub in Setup'
                        ? 'bg-[#1e1e1e] text-[#d4af37] border border-[#d4af37]/30'
                        : 'bg-[#181818] text-[#888888] border border-white/10'
                    }`}>
                      {wh.status === 'Operational Node' ? 'Active' : wh.status === 'Hub in Setup' ? 'In Setup' : 'Planned'}
                    </span>
                  </div>

                  {/* Code on Image */}
                  <div className="absolute bottom-2 left-3">
                    <span className="font-mono text-xs font-black text-white bg-[#0a0a0a]/90 px-2 py-0.5 rounded border border-white/10">
                      {wh.code}
                    </span>
                  </div>
                </div>

                {/* Node Details */}
                <div className="p-4 space-y-3">
                  <div>
                    <span className="text-[10px] font-semibold text-[#d4af37] uppercase tracking-wider">{wh.zone}</span>
                    <h3 className="text-base font-heading font-bold text-white group-hover:text-[#d4af37] transition-colors mt-0.5">
                      {wh.name}
                    </h3>
                    <p className="text-xs text-[#888888] flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#666666] shrink-0" />
                      <span className="truncate">{wh.sector}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="p-2 rounded-lg bg-[#0a0a0a] border border-white/5">
                      <span className="text-[#666666] block text-[10px]">Capacity</span>
                      <span className="text-white font-bold">{wh.capacitySqFt}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0a0a0a] border border-white/5">
                      <span className="text-[#666666] block text-[10px]">Radius</span>
                      <span className="text-white font-bold">{wh.fulfillmentRadius}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#888888] flex items-center justify-between">
                    <span>Type: {wh.hubType.replace('Micro-Fulfillment ', '')}</span>
                    {wh.activeSKUs > 0 ? (
                      <span className="text-[#d4af37] font-semibold">{wh.activeSKUs} SKUs</span>
                    ) : (
                      <span className="text-[#555555] italic">Details Coming Soon</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Inspect Strip */}
              <div className="px-4 py-3 bg-[#0a0a0a] border-t border-white/5 flex items-center justify-between text-xs font-semibold text-[#d4af37] group-hover:text-[#e2c25d]">
                <span>Inspect Node Details</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Selected Warehouse Detail Modal */}
        {selectedWarehouse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/80 backdrop-blur-md">
            <div className="relative w-full max-w-2xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
              <div className="relative h-56">
                <img src={selectedWarehouse.image} alt={selectedWarehouse.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent"></div>
                <button
                  onClick={() => setSelectedWarehouse(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0a0a0a]/80 text-white flex items-center justify-center border border-white/10 hover:bg-[#161616] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-[#0a0a0a] text-[#d4af37] font-mono text-xs font-bold border border-white/10 uppercase">
                  Conceptual Visual
                </div>
                <div className="absolute bottom-4 left-6">
                  <span className="font-mono text-xs text-[#d4af37] font-bold">{selectedWarehouse.code}</span>
                  <h3 className="text-2xl font-heading font-black text-white">{selectedWarehouse.name}</h3>
                  <p className="text-xs text-[#888888] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                    {selectedWarehouse.sector} ({selectedWarehouse.zone})
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/5">
                    <span className="text-[#666666] block text-[10px]">Status</span>
                    <span className="text-[#d4af37] font-bold">{selectedWarehouse.status}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/5">
                    <span className="text-[#666666] block text-[10px]">Total Area</span>
                    <span className="text-white font-bold">{selectedWarehouse.capacitySqFt}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/5">
                    <span className="text-[#666666] block text-[10px]">Dispatch Radius</span>
                    <span className="text-white font-bold">{selectedWarehouse.fulfillmentRadius}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/5">
                    <span className="text-[#666666] block text-[10px]">Active SKUs</span>
                    <span className="text-[#d4af37] font-bold">{selectedWarehouse.activeSKUs > 0 ? selectedWarehouse.activeSKUs : 'In Setup'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-white">Facility Features & Infrastructure Specs:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(selectedWarehouse.features || []).map((feature, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-[#0a0a0a] border border-white/5 flex items-center gap-2 text-xs text-[#cccccc]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/5 text-xs text-[#888888] flex items-center justify-between">
                  <span>Facility Management / Contact:</span>
                  <span className="text-white font-semibold">{selectedWarehouse.manager}</span>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    onClick={() => setSelectedWarehouse(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#161616] hover:bg-[#202020] text-white font-semibold text-xs transition-colors border border-white/10 cursor-pointer"
                  >
                    Close Node View
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
