import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Activity, 
  Truck, 
  Building2, 
  Store, 
  Cpu, 
  ShieldCheck, 
  Clock, 
  Zap, 
  CheckCircle2, 
  TrendingUp, 
  Radio, 
  Pause, 
  Play,
  Layers,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface TickerItem {
  id: string;
  category: 'EATOHUB' | 'WAREHOUSES' | 'FLEET' | 'CLOUD_AI' | 'AGRO' | 'COMMERCE';
  title: string;
  value: string;
  detail: string;
  change?: string;
  positive?: boolean;
  viewTarget?: 'home' | 'shop' | 'warehouses' | 'services' | 'tracking' | 'partners';
  icon: React.ElementType;
}

export const EcosystemTicker: React.FC = () => {
  const { setCurrentView, addToast } = useApp();
  const [isPaused, setIsPaused] = useState(false);
  const [tickerSpeed, setTickerSpeed] = useState<'normal' | 'fast'>('normal');

  // Simulated real-time dynamic values that gently fluctuate
  const [liveMetrics, setLiveMetrics] = useState({
    activeOrders: 1846,
    avgDeliveryMin: 24.2,
    activeEVRiders: 192,
    apiLatencyMs: 14,
    coldStorageTemp: -18.4,
    warehouseThroughput: 840,
    uptimePercent: 99.98,
    activeSKUs: 98450
  });

  // Micro-fluctuation loop to make telemetry feel live
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        activeOrders: prev.activeOrders + (Math.random() > 0.4 ? 1 : -1),
        avgDeliveryMin: Number((24 + Math.random() * 0.8).toFixed(1)),
        activeEVRiders: Math.max(180, prev.activeEVRiders + (Math.random() > 0.5 ? 1 : -1)),
        apiLatencyMs: Math.floor(12 + Math.random() * 5),
        coldStorageTemp: Number((-18.5 + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        warehouseThroughput: prev.warehouseThroughput + Math.floor(Math.random() * 3),
        uptimePercent: 99.98,
        activeSKUs: prev.activeSKUs + (Math.random() > 0.6 ? 2 : 0)
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const tickerItems: TickerItem[] = [
    {
      id: 'eatohub-live',
      category: 'EATOHUB',
      title: 'Eatohub Quick-Commerce',
      value: `${liveMetrics.activeOrders.toLocaleString()} Active Orders`,
      detail: `Avg Delivery ${liveMetrics.avgDeliveryMin}m • Noida Grid`,
      change: '+14% vs avg',
      positive: true,
      viewTarget: 'shop',
      icon: Store
    },
    {
      id: 'warehouses-grid',
      category: 'WAREHOUSES',
      title: '24 Noida Dark Stores',
      value: '24/24 Nodes Operational',
      detail: `${liveMetrics.activeSKUs.toLocaleString()} Live SKUs • Cold Chain ${liveMetrics.coldStorageTemp}°C`,
      change: '100% Online',
      positive: true,
      viewTarget: 'warehouses',
      icon: Building2
    },
    {
      id: 'fleet-dispatch',
      category: 'FLEET',
      title: 'TR EV Green Fleet',
      value: `${liveMetrics.activeEVRiders} Active EV Riders`,
      detail: '0g Carbon Transit • Sectors 18, 62, 132',
      change: 'Zero-Emission',
      positive: true,
      viewTarget: 'tracking',
      icon: Truck
    },
    {
      id: 'cloud-latency',
      category: 'CLOUD_AI',
      title: 'TR Cloud & AI Services',
      value: `${liveMetrics.apiLatencyMs}ms Edge Latency`,
      detail: `${liveMetrics.uptimePercent}% Platform Uptime SLA`,
      change: 'Optimal',
      positive: true,
      viewTarget: 'services',
      icon: Cpu
    },
    {
      id: 'fulfillment-flow',
      category: 'COMMERCE',
      title: 'Fulfillment Velocity',
      value: `${liveMetrics.warehouseThroughput} Units/Hour`,
      detail: 'Micro-Hub TR-WH-01 Express Dispatch',
      change: '+9.2%',
      positive: true,
      viewTarget: 'warehouses',
      icon: Activity
    },
    {
      id: 'merchant-growth',
      category: 'COMMERCE',
      title: 'Partner Onboarding',
      value: '28 New Merchants Today',
      detail: 'Direct Onboarding • Zero Upfront Setup',
      change: 'Noida Hub',
      positive: true,
      viewTarget: 'partners',
      icon: ShieldCheck
    },
    {
      id: 'farm-supply',
      category: 'AGRO',
      title: 'Agro Fresh Supply Chain',
      value: '4,250 kg Farm Produce',
      detail: 'Grade-A Harvest Verified at Sector 62',
      change: 'Direct Source',
      positive: true,
      viewTarget: 'shop',
      icon: Sparkles
    }
  ];

  // Duplicate for seamless infinite loop
  const duplicatedItems = [...tickerItems, ...tickerItems];

  const handleItemClick = (item: TickerItem) => {
    if (item.viewTarget) {
      setCurrentView(item.viewTarget);
      addToast({
        title: `${item.title} Telemetry`,
        description: `Navigating to ${item.title} dashboard to inspect live node operations.`,
        type: 'info',
        duration: 3500
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="ecosystem-live-ticker"
      className="relative z-20 bg-[#0d0d0d] border-y border-white/10 overflow-hidden select-none"
      aria-label="Live Ecosystem Telemetry Ticker"
    >
      <div className="max-w-7xl mx-auto flex items-stretch">
        {/* Left Fixed Badge / Anchor */}
        <div className="shrink-0 z-10 flex items-center gap-2.5 px-3.5 sm:px-5 py-2.5 bg-[#121212] border-r border-white/10 shadow-[4px_0_12px_rgba(0,0,0,0.5)]">
          <div className="relative flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]"></span>
            <span className="absolute w-4 h-4 rounded-full bg-[#d4af37]/40 animate-ping"></span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#d4af37] font-black leading-none">
              ECOSYSTEM PULSE
            </span>
            <span className="text-[9px] font-mono text-[#888888] leading-tight mt-0.5 hidden xs:inline">
              LIVE TELEMETRY
            </span>
          </div>

          {/* Quick Play/Pause & Speed Controller */}
          <div className="flex items-center gap-1 ml-2 pl-2 border-l border-white/10">
            <button
              onClick={() => setIsPaused(!isPaused)}
              title={isPaused ? "Resume scrolling" : "Pause scrolling"}
              className="w-5 h-5 rounded bg-[#1a1a1a] hover:bg-[#252525] text-[#888888] hover:text-white flex items-center justify-center border border-white/5 transition-colors cursor-pointer"
              aria-label={isPaused ? "Play ticker" : "Pause ticker"}
            >
              {isPaused ? <Play className="w-2.5 h-2.5 text-[#d4af37]" /> : <Pause className="w-2.5 h-2.5" />}
            </button>
          </div>
        </div>

        {/* Scrolling Ticker Track */}
        <div 
          className="relative flex-1 overflow-hidden flex items-center py-2 group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Subtle Fade gradients on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0d0d0d] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0d0d0d] to-transparent z-10 pointer-events-none"></div>

          {/* Marquee Track Container */}
          <div 
            className="flex items-center gap-4 sm:gap-6 whitespace-nowrap animate-ticker"
            style={{
              animationPlayState: isPaused ? 'paused' : 'running',
              animationDuration: tickerSpeed === 'fast' ? '25s' : '45s'
            }}
          >
            {duplicatedItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.id}-${index}`}
                  onClick={() => handleItemClick(item)}
                  role="button"
                  tabIndex={0}
                  className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 hover:border-[#d4af37]/40 text-xs text-[#cccccc] hover:text-white transition-all cursor-pointer shadow-sm group/item"
                >
                  {/* Category Pill / Icon */}
                  <div className="w-6 h-6 rounded-lg bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-[#d4af37] group-hover/item:scale-110 transition-transform shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  {/* Content */}
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col text-left">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#888888]">
                          {item.title}:
                        </span>
                        <span className="text-xs font-bold text-white tracking-tight">
                          {item.value}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#777777] group-hover/item:text-[#aaaaaa] transition-colors leading-tight">
                        {item.detail}
                      </span>
                    </div>

                    {/* Change / Status Badge */}
                    {item.change && (
                      <span className="ml-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#1f1f1f] text-[#d4af37] border border-[#d4af37]/20">
                        {item.change}
                      </span>
                    )}

                    <ChevronRight className="w-3 h-3 text-[#555555] group-hover/item:text-[#d4af37] transition-colors shrink-0" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Live Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-4 bg-[#121212] border-l border-white/10 shrink-0 text-[10px] font-mono text-[#888888]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Noida Gateway: <strong className="text-[#d4af37]">Active</strong></span>
        </div>
      </div>
    </section>
  );
};
