import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Truck, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Plus, 
  Minus, 
  MapPin, 
  Sparkles,
  Share2
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    cart, 
    updateCartQuantity,
    setIsCartOpen,
    showToast
  } = useApp();

  const [modalQty, setModalQty] = useState(1);

  if (!selectedProduct) return null;

  const inWish = isInWishlist(selectedProduct.id);
  const cartItem = cart.find(c => c.product.id === selectedProduct.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard!', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a0a]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#111111] border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0a0a0a]/80 text-white flex items-center justify-center border border-white/10 hover:bg-[#161616] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          {/* Left Column: Product Image & Badges */}
          <div className="md:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0a] aspect-square border border-white/5">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              {selectedProduct.discountPercent > 0 && (
                <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-[#d4af37] text-[#0a0a0a] text-xs font-black shadow-lg">
                  {selectedProduct.discountPercent}% OFF
                </div>
              )}
            </div>

            {/* Quick Origin & Delivery Badges */}
            <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/5 text-xs space-y-2 text-[#cccccc]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span className="truncate">Node: <strong className="text-white">{selectedProduct.warehouseNode}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                <span>Est. Delivery: <strong className="text-white">{selectedProduct.estimatedDeliveryMin}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#888888] shrink-0" />
                <span>Quality Verified & Sealed Packaging</span>
              </div>
            </div>
          </div>

          {/* Right Column: Specifications & Actions */}
          <div className="md:col-span-7 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Category, Rating & Veg Status */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0a0a0a] text-[#d4af37] border border-[#d4af37]/30 uppercase tracking-wider">
                  {selectedProduct.category} • {selectedProduct.subcategory}
                </span>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-[#d4af37] font-bold text-xs">
                    <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                    <span>{selectedProduct.rating}</span>
                    <span className="text-[#666666]">({selectedProduct.reviewsCount})</span>
                  </div>

                  <button
                    onClick={handleShare}
                    className="p-1.5 rounded-lg bg-[#0a0a0a] text-[#888888] hover:text-white border border-white/5 cursor-pointer"
                    title="Share item"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Product Title */}
              <h3 className="text-xl sm:text-2xl font-heading font-black text-white">
                {selectedProduct.name}
              </h3>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-heading font-black text-white">
                  ₹{selectedProduct.price}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-base text-[#666666] line-through">
                    ₹{selectedProduct.originalPrice}
                  </span>
                )}
                <span className="text-xs text-[#888888]">
                  / {selectedProduct.unit}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#cccccc] leading-relaxed pt-1">
                {selectedProduct.description}
              </p>

              {/* Nutrition & Portion Info */}
              {selectedProduct.nutritionInfo && (
                <div className="p-3 rounded-xl bg-[#0a0a0a] border border-white/5 text-xs">
                  <span className="text-[#888888] font-semibold block mb-1">Nutrition & Portion Info:</span>
                  <span className="text-white">{selectedProduct.nutritionInfo}</span>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(selectedProduct.tags || []).map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-[#0a0a0a] border border-white/5 text-[#888888] text-[10px]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="pt-4 border-t border-white/5 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity Incrementer */}
                <div className="flex items-center gap-2 bg-[#0a0a0a] border border-white/10 rounded-xl p-1.5">
                  <button
                    onClick={() => setModalQty(Math.max(1, modalQty - 1))}
                    className="w-8 h-8 rounded-lg bg-[#161616] hover:bg-[#202020] text-white flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold text-white px-2 min-w-[24px] text-center">{modalQty}</span>
                  <button
                    onClick={() => setModalQty(modalQty + 1)}
                    className="w-8 h-8 rounded-lg bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => {
                    addToCart(selectedProduct, modalQty);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Basket • ₹{selectedProduct.price * modalQty}</span>
                </button>

                {/* Wishlist Heart */}
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className={`p-3 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    inWish
                      ? 'bg-rose-500/20 text-rose-400 border-rose-500/50'
                      : 'bg-[#0a0a0a] text-[#888888] border-white/10 hover:text-white'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWish ? 'fill-rose-500' : ''}`} />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct, modalQty);
                  setSelectedProduct(null);
                  setIsCartOpen(true);
                }}
                className="w-full py-2.5 rounded-xl bg-[#161616] hover:bg-[#202020] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/5 cursor-pointer"
              >
                <span>Instant Buy & Checkout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
