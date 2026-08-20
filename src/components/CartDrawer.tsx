import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  Tag, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Truck, 
  ShieldCheck, 
  Percent
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart,
    appliedCoupon, 
    couponDiscount, 
    applyCoupon, 
    removeCoupon,
    cartSubtotal, 
    deliveryFee,
    taxes,
    cartTotal, 
    setIsCheckoutOpen,
    setCurrentView
  } = useApp();

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isCartOpen) return null;

  const subtotal = cartSubtotal;
  const total = cartTotal;
  const freeDeliveryThreshold = 399;
  const isFreeDelivery = deliveryFee === 0 && subtotal > 0;
  const progressToFree = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon.trim());
      setInputCoupon('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#111111] border-l border-white/10 shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#0a0a0a]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#161616] text-[#d4af37] border border-white/10 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-heading font-black text-white">Your Eatohub Basket</h3>
                <p className="text-[11px] text-[#888888]">
                  {cart.reduce((s, i) => s + i.quantity, 0)} items selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-8 h-8 rounded-full bg-[#161616] text-[#888888] hover:text-white border border-white/5 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Free Delivery Bar */}
          <div className="px-5 py-3 bg-[#0a0a0a] border-b border-white/5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[#cccccc] font-semibold flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#d4af37]" />
                {isFreeDelivery ? (
                  <span className="text-[#d4af37] font-bold">You unlocked FREE Delivery! 🎉</span>
                ) : (
                  <span>Add <strong>₹{freeDeliveryThreshold - subtotal}</strong> more for Free Delivery</span>
                )}
              </span>
              <span className="text-[10px] font-mono text-[#888888]">{progressToFree}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#161616] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#d4af37] to-[#e2c25d] transition-all duration-300 rounded-full"
                style={{ width: `${progressToFree}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Item List (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] border border-white/5 flex items-center justify-center text-[#666666] mx-auto">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h4 className="text-sm font-bold text-white">Your basket is empty</h4>
                <p className="text-xs text-[#888888] max-w-xs mx-auto">
                  Explore our curated menus, fresh groceries, and everyday household essentials.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setCurrentView('shop');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs cursor-pointer"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.product.id}
                  className="p-3 rounded-2xl bg-[#0a0a0a] border border-white/5 flex items-center gap-3.5"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-white truncate">{item.product.name}</h5>
                    <p className="text-[10px] text-[#888888] mt-0.5 truncate">{item.product.warehouseNode}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-black text-[#d4af37]">₹{item.product.price}</span>
                      <span className="text-[10px] text-[#666666]">/ {item.product.unit}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-[#666666] hover:text-rose-400 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5 bg-[#161616] border border-white/10 rounded-lg p-0.5">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="w-5 h-5 rounded bg-[#202020] text-white flex items-center justify-center text-xs cursor-pointer"
                      >
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                      <span className="text-xs font-bold text-white px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="w-5 h-5 rounded bg-[#d4af37] text-[#0a0a0a] flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer / Bill Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-[#0a0a0a] space-y-4">
              {/* Coupon Form */}
              {appliedCoupon ? (
                <div className="p-2.5 rounded-xl bg-[#161616] border border-[#d4af37]/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#d4af37] font-bold">
                    <Percent className="w-3.5 h-3.5" />
                    <span>Coupon <strong>{appliedCoupon}</strong> Active (-₹{couponDiscount})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[10px] text-rose-400 hover:underline font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter Coupon (e.g. WELCOME50, TRGROUPS)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value.toUpperCase())}
                    className="flex-1 bg-[#161616] text-xs text-white px-3 py-2 rounded-xl border border-white/10 focus:outline-none uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-xl bg-[#222222] hover:bg-[#2a2a2a] text-[#d4af37] border border-white/10 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Bill Details */}
              <div className="space-y-1.5 text-xs text-[#888888]">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span className="text-white font-medium">₹{subtotal}</span>
                </div>

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#d4af37] font-medium">
                    <span>Coupon Discount</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  {isFreeDelivery ? (
                    <span className="text-[#d4af37] font-bold">FREE</span>
                  ) : (
                    <span className="text-white">₹{deliveryFee}</span>
                  )}
                </div>

                {taxes > 0 && (
                  <div className="flex justify-between text-[11px] text-[#666666]">
                    <span>Estimated GST (5%)</span>
                    <span>₹{taxes}</span>
                  </div>
                )}

                <div className="flex justify-between pt-2 border-t border-white/10 font-heading font-black text-sm text-white">
                  <span>Total Amount</span>
                  <span className="text-[#d4af37] text-base">₹{total}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                id="btn-drawer-proceed-checkout"
                className="w-full py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
