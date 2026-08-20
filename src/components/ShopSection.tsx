import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  Star, 
  Filter, 
  Flame, 
  CheckCircle2, 
  Sparkles, 
  SlidersHorizontal, 
  Plus, 
  Minus, 
  Leaf, 
  MapPin, 
  Clock, 
  Tag, 
  X,
  Layers
} from 'lucide-react';
import { Product } from '../types';
import { ProductDetailModal } from './ProductDetailModal';

export const ShopSection: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory, 
    searchQuery, 
    setSearchQuery,
    addToCart, 
    cart, 
    updateCartQuantity, 
    toggleWishlist, 
    isInWishlist, 
    selectedProduct, 
    setSelectedProduct,
    setIsCartOpen
  } = useApp();

  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [vegOnly, setVegOnly] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'All Items', icon: '✨' },
    { id: 'food', label: 'Food & Meals', icon: '🍔' },
    { id: 'grocery', label: 'Fresh Grocery', icon: '🛒' },
    { id: 'essentials', label: 'Everyday Essentials', icon: '🏠' },
    { id: 'beverages', label: 'Beverages', icon: '☕' },
    { id: 'bakery', label: 'Bakery', icon: '🥐' }
  ];

  // Filtering products
  const filteredProducts = products.filter((prod) => {
    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesVeg = !vegOnly || prod.isVeg === true;
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesVeg && matchesSearch;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
  });

  const getCartQuantity = (productId: string) => {
    const found = cart.find((i) => i.product.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="shop-section">
      <div className="space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em] mb-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Eatohub Digital Marketplace</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-white tracking-tight">
              SHOP PRODUCTS & ESSENTIALS
            </h2>
            <p className="text-xs sm:text-sm text-[#888888] mt-1">
              Browse authentic food, farm-fresh produce, and daily home items dispatched from our Noida warehouse nodes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center gap-2 shadow-lg cursor-pointer transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Basket ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
            </button>
          </div>
        </div>

        {/* Category Pills Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              id={`cat-pill-${cat.id}`}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#d4af37] text-[#0a0a0a] shadow-lg font-bold'
                  : 'bg-[#111111] text-[#888888] hover:text-white border border-white/5'
              }`}
            >
              <span className="text-sm">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Search, Filters, and Sorting Bar */}
        <div className="p-4 rounded-2xl bg-[#111111] border border-white/10 flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Bar */}
          <div className="relative w-full lg:w-96">
            <input
              type="text"
              placeholder="Search dishes, fruits, milk, cleaners..."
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

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            {/* 100% Veg Toggle */}
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                vegOnly
                  ? 'bg-[#1e1e1e] text-[#d4af37] border-[#d4af37]/50'
                  : 'bg-[#0a0a0a] text-[#888888] border-white/5 hover:text-white'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37]"></span>
              <span>100% Pure Veg</span>
            </button>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#888888] font-semibold flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3" /> Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#0a0a0a] text-xs font-semibold text-white px-3 py-2 rounded-xl border border-white/10 focus:outline-none focus:border-[#d4af37]/50"
              >
                <option value="featured">Featured / Bestsellers</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {sortedProducts.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#111111] border border-white/10 space-y-3">
            <ShoppingBag className="w-12 h-12 text-[#666666] mx-auto" />
            <h4 className="text-lg font-bold text-white">No products found</h4>
            <p className="text-xs text-[#888888]">Try clearing filters or adjusting your search term.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                setVegOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {sortedProducts.map((prod) => {
              const qtyInCart = getCartQuantity(prod.id);
              const inWish = isInWishlist(prod.id);

              return (
                <div
                  key={prod.id}
                  id={`product-card-${prod.id}`}
                  className="group relative rounded-2xl bg-[#111111] border border-white/5 hover:border-[#d4af37]/40 shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Image Area */}
                    <div 
                      onClick={() => setSelectedProduct(prod)}
                      className="relative h-48 overflow-hidden bg-[#0a0a0a] cursor-pointer"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent"></div>

                      {/* Discount Badge */}
                      {prod.discountPercent > 0 && (
                        <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#d4af37] text-[#0a0a0a] text-[10px] font-black shadow-md">
                          {prod.discountPercent}% OFF
                        </div>
                      )}

                      {/* Veg / Non-Veg Indicator */}
                      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-sm border p-0.5 flex items-center justify-center bg-[#0a0a0a]/90 ${
                          prod.isVeg ? 'border-emerald-500' : 'border-rose-500'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${prod.isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(prod.id);
                          }}
                          className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md border cursor-pointer ${
                            inWish
                              ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                              : 'bg-[#0a0a0a]/80 text-[#888888] border-white/10 hover:text-white'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${inWish ? 'fill-rose-500' : ''}`} />
                        </button>
                      </div>

                      {/* Warehouse Node Tag */}
                      <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] text-[#cccccc]">
                        <span className="bg-[#0a0a0a]/90 px-2 py-0.5 rounded font-mono border border-white/10">
                          {prod.warehouseNode.split('(')[0]}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-[#d4af37]">
                          <Clock className="w-3 h-3" /> {prod.estimatedDeliveryMin}
                        </span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[10px] font-bold text-[#888888] uppercase tracking-wider">
                          {prod.subcategory}
                        </span>
                        <div className="flex items-center gap-1 text-[#d4af37] font-bold text-xs">
                          <Star className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                          <span>{prod.rating}</span>
                          <span className="text-[#666666] text-[10px]">({prod.reviewsCount})</span>
                        </div>
                      </div>

                      <h3
                        onClick={() => setSelectedProduct(prod)}
                        className="text-sm font-heading font-bold text-white group-hover:text-[#d4af37] transition-colors line-clamp-1 cursor-pointer"
                      >
                        {prod.name}
                      </h3>

                      <p className="text-xs text-[#888888] line-clamp-2 leading-relaxed">
                        {prod.shortDescription}
                      </p>

                      <div className="text-[11px] text-[#666666]">
                        Unit: <span className="text-[#cccccc] font-medium">{prod.unit}</span>
                      </div>
                    </div>
                  </div>

                  {/* Price & Add to Cart Controls */}
                  <div className="p-4 pt-0 border-t border-white/5 flex items-center justify-between gap-2 mt-2">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-heading font-black text-white">
                          ₹{prod.price}
                        </span>
                        {prod.originalPrice > prod.price && (
                          <span className="text-xs text-[#666666] line-through">
                            ₹{prod.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    {qtyInCart > 0 ? (
                      <div className="flex items-center gap-2 bg-[#0a0a0a] border border-[#d4af37]/40 rounded-xl p-1">
                        <button
                          onClick={() => updateCartQuantity(prod.id, qtyInCart - 1)}
                          className="w-6 h-6 rounded-lg bg-[#161616] hover:bg-[#222222] text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#d4af37] px-1">{qtyInCart}</span>
                        <button
                          onClick={() => updateCartQuantity(prod.id, qtyInCart + 1)}
                          className="w-6 h-6 rounded-lg bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] flex items-center justify-center font-bold text-xs cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(prod, 1)}
                        id={`btn-add-cart-${prod.id}`}
                        className="px-3.5 py-2 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Detail Modal Popup */}
      <ProductDetailModal />
    </section>
  );
};
