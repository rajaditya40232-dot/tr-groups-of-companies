import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  Building2, 
  ShieldCheck, 
  PackageCheck, 
  ChevronRight, 
  Sparkles,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

export const OrderTrackingSection: React.FC = () => {
  const { 
    orders, 
    activeOrder, 
    setActiveOrder, 
    updateOrderStatus,
    setCurrentView
  } = useApp() as any;

  const currentOrder = activeOrder || (orders && orders.length > 0 ? orders[0] : null);

  const stages: { key: OrderStatus; label: string; desc: string }[] = [
    { key: 'Order Placed', label: '1. Order Placed', desc: 'Order received and logged in system' },
    { key: 'Confirmed', label: '2. Confirmed', desc: 'Accepted by kitchen / dark store' },
    { key: 'Preparing / Packing', label: '3. Preparing & Packed', desc: 'Quality checked and packed in insulated bag' },
    { key: 'Dispatched', label: '4. Dispatched', desc: 'Handed over to nearest electric fleet rider' },
    { key: 'Out for Delivery', label: '5. Out for Delivery', desc: 'Rider is en route to your location' },
    { key: 'Delivered', label: '6. Delivered', desc: 'Delivered safely at your doorstep' }
  ];

  const getStageIndex = (status: OrderStatus) => {
    return stages.findIndex(s => s.key === status);
  };

  const currentStageIndex = currentOrder ? getStageIndex(currentOrder.status) : 0;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="order-tracking-section">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Truck className="w-3.5 h-3.5" />
            <span>Live Milestone Tracking & Dispatch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
            ORDER TRACKING & FULFILLMENT
          </h2>
          <p className="text-xs sm:text-sm text-[#888888]">
            Real-time status updates from our 24 Noida dark-store nodes to your doorstep.
          </p>
        </div>

        {/* Order Selector (if multiple orders exist) */}
        {orders && orders.length > 1 && (
          <div className="p-4 rounded-2xl bg-[#111111] border border-white/10 flex items-center gap-3 overflow-x-auto">
            <span className="text-xs text-[#888888] font-semibold shrink-0">Your Orders:</span>
            {orders.map((ord: Order) => (
              <button
                key={ord.id}
                onClick={() => setActiveOrder(ord)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 cursor-pointer ${
                  currentOrder?.id === ord.id
                    ? 'bg-[#d4af37] text-[#0a0a0a] shadow-md'
                    : 'bg-[#0a0a0a] text-[#888888] border border-white/5 hover:text-white'
                }`}
              >
                {ord.id} ({ord.items.length} items)
              </button>
            ))}
          </div>
        )}

        {/* Active Order Tracker Card */}
        {currentOrder ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 6-Stage Timeline */}
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-[#111111] border border-white/10 shadow-2xl space-y-8">
              {/* Order Status Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#0a0a0a] border border-white/5">
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-[#888888]">Active Tracking</span>
                  <h3 className="text-lg font-heading font-black text-white flex items-center gap-2">
                    <span>Order #{currentOrder.id}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#1e1e1e] text-[#d4af37] border border-[#d4af37]/30 uppercase">
                      {currentOrder.status}
                    </span>
                  </h3>
                  <p className="text-xs text-[#888888] mt-0.5">
                    Fulfillment Node: <strong className="text-white">{currentOrder.assignedWarehouse}</strong>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-[#888888] uppercase font-bold">Estimated Arrival</span>
                  <p className="text-sm font-black text-[#d4af37]">{currentOrder.estimatedDelivery}</p>
                </div>
              </div>

              {/* 6-Stage Timeline List */}
              <div className="space-y-6 relative pl-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-white/10">
                {stages.map((stage, idx) => {
                  const isCompleted = idx <= currentStageIndex;
                  const isCurrent = idx === currentStageIndex;

                  return (
                    <div key={stage.key} className="relative flex items-start gap-4">
                      {/* Milestone Dot */}
                      <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] transition-all ${
                        isCompleted
                          ? 'bg-[#d4af37] border-[#d4af37] text-[#0a0a0a] font-bold'
                          : 'bg-[#0a0a0a] border-white/20 text-[#666666]'
                      }`}>
                        {isCompleted ? '✓' : idx + 1}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-sm font-bold ${isCurrent ? 'text-[#d4af37]' : isCompleted ? 'text-white' : 'text-[#666666]'}`}>
                            {stage.label}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-[#1e1e1e] text-[#d4af37] border border-[#d4af37]/30 text-[10px] font-bold">
                              In Progress
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#888888] mt-0.5">{stage.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Interactive Demo Simulator Buttons */}
              <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#d4af37] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Interactive Stage Simulator (Test Live Order Transitions):</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 pt-1">
                  {stages.map((stage) => (
                    <button
                      key={stage.key}
                      onClick={() => updateOrderStatus(currentOrder.id, stage.key)}
                      className={`px-2 py-1.5 rounded-lg text-[10px] font-bold border transition-all truncate cursor-pointer ${
                        currentOrder.status === stage.key
                          ? 'bg-[#d4af37] text-[#0a0a0a] border-[#d4af37]'
                          : 'bg-[#161616] text-[#888888] border-white/5 hover:text-white'
                      }`}
                    >
                      {stage.key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Driver & Node Summary */}
            <div className="lg:col-span-4 space-y-6">
              {/* Delivery Partner Profile */}
              <div className="p-6 rounded-3xl bg-[#111111] border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#161616] text-[#d4af37] border border-white/10 flex items-center justify-center font-bold text-lg">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase font-bold text-[#888888]">Assigned Fleet Rider</span>
                    <h4 className="text-sm font-bold text-white">Rohit Bhati</h4>
                    <p className="text-xs text-[#888888]">Ather 450X (EV Fleet #ND-24)</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                  <span className="text-[#888888]">Contact:</span>
                  <a
                    href="tel:+919876543210"
                    className="px-3 py-1.5 rounded-lg bg-[#161616] hover:bg-[#202020] text-[#d4af37] border border-white/5 font-semibold flex items-center gap-1.5"
                  >
                    <Phone className="w-3 h-3" />
                    <span>+91 98765 43210</span>
                  </a>
                </div>
              </div>

              {/* Delivery Address Card */}
              <div className="p-6 rounded-3xl bg-[#111111] border border-white/10 space-y-3 text-xs">
                <span className="text-[10px] font-mono uppercase font-bold text-[#888888]">Destination Address</span>
                <p className="font-bold text-white">{currentOrder.address.fullName}</p>
                <p className="text-[#cccccc]">{currentOrder.address.street}</p>
                <p className="text-[#888888]">{currentOrder.address.sectorArea}, {currentOrder.address.city}</p>
                <p className="text-[#888888]">Phone: {currentOrder.address.phone}</p>
              </div>

              {/* Item List Summary */}
              <div className="p-6 rounded-3xl bg-[#111111] border border-white/10 space-y-3 text-xs">
                <span className="text-[10px] font-mono uppercase font-bold text-[#888888]">Items Ordered ({currentOrder.items.length})</span>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {currentOrder.items.map((it: any, i: number) => (
                    <div key={i} className="flex justify-between items-center text-[#cccccc]">
                      <span className="truncate pr-2">{it.quantity}x {it.product?.name || 'Product'}</span>
                      <span className="font-semibold text-white">₹{(it.product?.price || 0) * it.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/5 flex justify-between font-bold text-white text-sm">
                  <span>Total Amount Paid</span>
                  <span className="text-[#d4af37]">₹{currentOrder.total}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="py-16 text-center rounded-3xl bg-[#111111] border border-white/10 space-y-4">
            <ShoppingBag className="w-12 h-12 text-[#666666] mx-auto" />
            <h3 className="text-lg font-bold text-white">No active orders found</h3>
            <p className="text-xs text-[#888888] max-w-sm mx-auto">
              Place a demo order from our food, grocery, or essentials catalog to watch the live milestone tracking in action!
            </p>
            <button
              onClick={() => {
                setCurrentView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Products & Place Demo Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
