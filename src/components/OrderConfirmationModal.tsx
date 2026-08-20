import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  Truck, 
  ArrowRight, 
  X, 
  ShoppingBag, 
  Clock, 
  ShieldCheck, 
  Copy
} from 'lucide-react';

export const OrderConfirmationModal: React.FC = () => {
  const { 
    isOrderSuccessOpen, 
    setIsOrderSuccessOpen, 
    activeOrder, 
    setCurrentView,
    addToast 
  } = useApp() as any;

  if (!isOrderSuccessOpen || !activeOrder) return null;

  const handleCopyOrderId = () => {
    navigator.clipboard?.writeText(activeOrder.id);
    if (addToast) addToast('Copied to clipboard', `Order #${activeOrder.id} copied.`, 'info');
  };

  const handleTrackOrder = () => {
    setIsOrderSuccessOpen(false);
    setCurrentView('order-tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#111111] border border-[#d4af37]/40 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6 text-center">
        {/* Close */}
        <button
          onClick={() => setIsOrderSuccessOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#161616] text-[#888888] hover:text-white flex items-center justify-center border border-white/5 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#1e1e1e] border border-[#d4af37]/50 text-[#d4af37] flex items-center justify-center shadow-xl shadow-black/50">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        {/* Success Header */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#d4af37]">
            Order Successfully Placed!
          </span>
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
            Thank You for Ordering
          </h3>
          <p className="text-xs text-[#888888]">
            Your items are being prepped at <strong className="text-white">{activeOrder.assignedWarehouse}</strong>.
          </p>
        </div>

        {/* Order ID Pill */}
        <div className="inline-flex items-center gap-2 p-2.5 px-4 rounded-xl bg-[#0a0a0a] border border-white/10 text-xs text-[#cccccc]">
          <span className="text-[#888888]">Order ID:</span>
          <span className="font-mono font-bold text-white">{activeOrder.id}</span>
          <button
            onClick={handleCopyOrderId}
            className="p-1 rounded bg-[#161616] hover:bg-[#222222] text-[#888888] hover:text-white ml-1 cursor-pointer border border-white/5"
            title="Copy ID"
          >
            <Copy className="w-3 h-3" />
          </button>
        </div>

        {/* Order Details Mini-Card */}
        <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-white/5 text-left text-xs space-y-2 text-[#888888]">
          <div className="flex justify-between items-center text-white font-semibold">
            <span>{activeOrder.items.length} Items Ordered</span>
            <span className="text-[#d4af37] font-bold">₹{activeOrder.total}</span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span className="truncate text-[#cccccc]">{activeOrder.address.street}, {activeOrder.address.sectorArea}</span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <Clock className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span>Estimated Delivery: <strong className="text-white">{activeOrder.estimatedDelivery}</strong></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <button
            onClick={handleTrackOrder}
            className="w-full py-3 px-4 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Truck className="w-4 h-4" />
            <span>Track Live Order Status</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsOrderSuccessOpen(false);
              setCurrentView('shop');
            }}
            className="w-full py-2.5 rounded-xl bg-[#161616] hover:bg-[#222222] text-[#cccccc] font-semibold text-xs border border-white/5 transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
