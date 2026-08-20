import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building2, 
  ShoppingBag, 
  Layers, 
  MapPin, 
  Phone, 
  Mail, 
  Search, 
  Heart, 
  Menu, 
  X, 
  ShieldCheck, 
  Sparkles, 
  Truck, 
  Briefcase, 
  Users, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { OFFICIAL_INFO } from '../data/mockData';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    setCurrentView, 
    cart, 
    cartTotal, 
    setIsCartOpen, 
    wishlist, 
    searchQuery, 
    setSearchQuery,
    setSelectedCategory
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleNavClick = (view: any) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentView('shop');
      setShowSearchInput(false);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0a0a0a]/95 border-b border-white/10 transition-all">
      {/* Top Corporate Credentials Strip */}
      <div className="bg-[#0d0d0d] border-b border-white/5 py-1.5 px-4 sm:px-6 lg:px-8 text-xs text-[#888888]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1 gap-x-4">
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 text-[#d4af37] font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
              {OFFICIAL_INFO.tagline}
            </span>
            <span className="hidden md:inline text-white/20">|</span>
            <span className="hidden md:flex items-center gap-1 text-[#888888]">
              <MapPin className="w-3.5 h-3.5 text-[#d4af37]/80" />
              {OFFICIAL_INFO.area} • {OFFICIAL_INFO.infrastructure}
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a 
              href={`tel:${OFFICIAL_INFO.founderPhone.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1 text-[#cccccc] hover:text-[#d4af37] transition-colors"
              title="Call TR Groups Corporate Desk"
            >
              <Phone className="w-3 h-3 text-[#d4af37]" />
              <span>{OFFICIAL_INFO.founderPhone}</span>
            </a>
            <span className="text-white/20">|</span>
            <a 
              href={`mailto:${OFFICIAL_INFO.founderEmail}`} 
              className="hidden sm:flex items-center gap-1 text-[#cccccc] hover:text-[#d4af37] transition-colors truncate max-w-[200px]"
              title="Email TR Groups"
            >
              <Mail className="w-3 h-3 text-[#d4af37]" />
              <span className="truncate">{OFFICIAL_INFO.founderEmail}</span>
            </a>
            <span className="text-white/20 hidden sm:inline">|</span>
            <button
              onClick={() => handleNavClick('admin')}
              id="nav-admin-quick-btn"
              className="flex items-center gap-1 text-[#d4af37] hover:text-white font-medium px-2 py-0.5 rounded bg-[#d4af37]/10 border border-[#d4af37]/30 hover:bg-[#d4af37]/20 transition-all text-[11px] uppercase tracking-wider"
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Admin Console</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo & Brand Architecture */}
          <div className="flex items-center gap-3 cursor-pointer select-none shrink-0" onClick={() => handleNavClick('home')}>
            <div className="w-11 h-11 rounded-xl bg-[#d4af37] flex items-center justify-center shadow-lg shadow-[#d4af37]/15 border border-[#d4af37]/50">
              <span className="font-heading font-black text-xl text-[#0a0a0a] tracking-tight">TR</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-black text-lg tracking-[0.1em] text-white uppercase">
                  TR Groups
                </span>
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] px-1.5 py-0.5 rounded bg-[#161616] text-[#d4af37] border border-[#d4af37]/30">
                  Parent
                </span>
              </div>
              <div className="text-[11px] text-[#888888] flex items-center gap-1">
                <span>Flagship:</span>
                <span className="text-[#d4af37] font-semibold flex items-center gap-0.5">
                  Eatohub <Sparkles className="w-2.5 h-2.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 text-[12px] uppercase tracking-[0.12em] font-medium text-[#aaaaaa]">
            <button
              onClick={() => handleNavClick('home')}
              id="nav-home"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'home'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Overview
            </button>

            <button
              onClick={() => handleNavClick('about')}
              id="nav-about"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'about'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              About & Founder
            </button>

            {/* Eatohub Showcase Hub Button */}
            <button
              onClick={() => handleNavClick('eatohub')}
              id="nav-eatohub"
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 border ${
                currentView === 'eatohub'
                  ? 'text-[#d4af37] bg-[#d4af37]/10 border-[#d4af37]/40 shadow-sm font-bold'
                  : 'text-[#d4af37] hover:text-white bg-[#141414] hover:bg-[#1a1a1a] border-[#d4af37]/30'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>Eatohub Platform</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
            </button>

            <button
              onClick={() => handleNavClick('shop')}
              id="nav-shop"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'shop'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Shop & Catalog
            </button>

            <button
              onClick={() => handleNavClick('warehouses')}
              id="nav-warehouses"
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1 ${
                currentView === 'warehouses'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              <Truck className="w-3.5 h-3.5 text-[#d4af37]" />
              <span>24 Warehouses</span>
            </button>

            <button
              onClick={() => handleNavClick('services')}
              id="nav-services"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'services'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Services (14)
            </button>

            <button
              onClick={() => handleNavClick('partners')}
              id="nav-partners"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'partners'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Partners
            </button>

            <button
              onClick={() => handleNavClick('careers')}
              id="nav-careers"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'careers'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Careers
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              id="nav-contact"
              className={`px-3 py-2 rounded-lg transition-all ${
                currentView === 'contact'
                  ? 'text-white bg-white/5 border border-white/10 font-bold'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Icons & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input / Trigger */}
            <div className="relative">
              {showSearchInput ? (
                <form onSubmit={handleSearchSubmit} className="flex items-center">
                  <input
                    type="text"
                    placeholder="Search food, grocery, essentials..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="w-48 sm:w-64 bg-[#141414] text-xs text-white px-3 py-2 pl-9 rounded-xl border border-[#d4af37]/40 focus:outline-none focus:ring-1 focus:ring-[#d4af37] shadow-inner"
                  />
                  <Search className="w-4 h-4 text-[#888888] absolute left-3 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowSearchInput(false)}
                    className="absolute right-2 text-[#888888] hover:text-white p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setShowSearchInput(true)}
                  id="nav-search-btn"
                  className="p-2.5 rounded-xl text-[#cccccc] hover:text-white bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 transition-colors"
                  aria-label="Search catalog"
                  title="Search Eatohub Products"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={() => handleNavClick('shop')}
              id="nav-wishlist-btn"
              className="p-2.5 rounded-xl text-[#cccccc] hover:text-[#d4af37] bg-[#141414] hover:bg-[#1a1a1a] border border-white/5 relative transition-colors"
              aria-label="Wishlist"
              title="Saved Items"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#d4af37] text-[#0a0a0a] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              id="nav-cart-btn"
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#d4af37]/15 transition-all cursor-pointer"
              title="View Shopping Basket"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#0a0a0a] text-[#d4af37] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-[#d4af37]">
                    {cartItemCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">
                {cartItemCount > 0 ? `₹${cartTotal}` : 'Cart'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="nav-mobile-menu-btn"
              className="xl:hidden p-2.5 rounded-xl text-[#cccccc] hover:text-white bg-[#141414] border border-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0a0a0a] border-b border-white/10 px-4 pt-2 pb-6 space-y-3">
          <div className="p-3 rounded-xl bg-[#111111] border border-white/10 space-y-2">
            <p className="text-[10px] font-semibold text-[#888888] uppercase tracking-[0.2em]">Ecosystem Portals</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNavClick('home')}
                className={`p-2.5 rounded-lg text-left text-xs font-medium border flex items-center gap-2 ${
                  currentView === 'home'
                    ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/40'
                    : 'bg-[#161616] text-[#cccccc] border-white/5'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#d4af37]" />
                <span>TR Groups HQ</span>
              </button>
              <button
                onClick={() => handleNavClick('eatohub')}
                className={`p-2.5 rounded-lg text-left text-xs font-medium border flex items-center gap-2 ${
                  currentView === 'eatohub'
                    ? 'bg-[#d4af37]/20 text-[#d4af37] border-[#d4af37]/40'
                    : 'bg-[#161616] text-[#cccccc] border-white/5'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
                <span>Eatohub Hub</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-xs font-medium uppercase tracking-wider">
            <button
              onClick={() => handleNavClick('home')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Overview
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              About & Founder
            </button>
            <button
              onClick={() => handleNavClick('shop')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Live Shop & Catalog
            </button>
            <button
              onClick={() => handleNavClick('warehouses')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              24 Warehouses (Noida)
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Services (14)
            </button>
            <button
              onClick={() => handleNavClick('partners')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Partners Onboarding
            </button>
            <button
              onClick={() => handleNavClick('careers')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Careers
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Contact Desk
            </button>
            <button
              onClick={() => handleNavClick('order-tracking')}
              className="text-left px-3 py-2 rounded-lg text-[#cccccc] hover:bg-[#141414] hover:text-white"
            >
              Order Tracker
            </button>
            <button
              onClick={() => handleNavClick('admin')}
              className="text-left px-3 py-2 rounded-lg text-[#d4af37] font-semibold hover:bg-[#141414]"
            >
              Admin Dashboard
            </button>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-[#888888]">
            <span>Founder: {OFFICIAL_INFO.founderName}</span>
            <span>{OFFICIAL_INFO.founderPhone}</span>
          </div>
        </div>
      )}
    </header>
  );
};
