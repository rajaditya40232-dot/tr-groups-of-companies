import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Smartphone, 
  MapPin, 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  ChevronRight, 
  Plus, 
  Minus, 
  ShieldCheck, 
  QrCode, 
  CreditCard, 
  Clock, 
  Truck, 
  ArrowLeft,
  Flame,
  Star,
  Tag,
  Bell,
  Home,
  Compass,
  Gift
} from 'lucide-react';
import { INITIAL_PRODUCTS, OFFICIAL_INFO } from '../data/mockData';

type MockScreen = 'home' | 'explore' | 'product' | 'cart' | 'checkout' | 'payment' | 'tracking' | 'account';

export const EatohubAppMockup: React.FC = () => {
  const { setCurrentView, navigateToShopCategory } = useApp();
  const [activeScreen, setActiveScreen] = useState<MockScreen>('home');
  const [mockCartQty, setMockCartQty] = useState(1);
  const [selectedMockPayment, setSelectedMockPayment] = useState<'upi' | 'card' | 'cod'>('upi');

  const screens: { id: MockScreen; label: string; number: string; icon: any }[] = [
    { id: 'home', label: '1. Home Hub', number: '01', icon: Home },
    { id: 'explore', label: '2. Explore Categories', number: '02', icon: Compass },
    { id: 'product', label: '3. Product Detail', number: '03', icon: Tag },
    { id: 'cart', label: '4. Cart & Promo', number: '04', icon: ShoppingBag },
    { id: 'checkout', label: '5. Checkout & Address', number: '05', icon: MapPin },
    { id: 'payment', label: '6. Payment Mode', number: '06', icon: CreditCard },
    { id: 'tracking', label: '7. Live Tracking', number: '07', icon: Truck },
    { id: 'account', label: '8. User Account', number: '08', icon: User }
  ];

  return (
    <div className="py-12">
      {/* Container Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
          <Smartphone className="w-3.5 h-3.5" />
          <span>Interactive Companion Mobile App Showcase</span>
        </div>
        <h3 className="text-2xl sm:text-4xl font-heading font-black text-white tracking-tight">
          SEE HOW EATOHUB WORKS
        </h3>
        <p className="text-xs sm:text-sm text-[#888888]">
          Click any screen below to explore the realistic Eatohub mobile application interface.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
        {/* Left: Screen Selectors & Explanation */}
        <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#666666] px-1">
            Select Screen to Preview:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {screens.map((screen) => {
              const Icon = screen.icon;
              const isCurrent = activeScreen === screen.id;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveScreen(screen.id)}
                  id={`mock-tab-${screen.id}`}
                  className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isCurrent
                      ? 'bg-[#161616] border-[#d4af37] text-white shadow-lg ring-1 ring-[#d4af37]/40'
                      : 'bg-[#111111] border-white/5 text-[#888888] hover:bg-[#161616] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                      isCurrent ? 'bg-[#d4af37] text-[#0a0a0a]' : 'bg-[#181818] text-[#888888]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold tracking-tight text-white">{screen.label}</h4>
                      <p className="text-[10px] text-[#777777]">
                        {screen.id === 'home' && 'Location, search, daily offers & quick categories'}
                        {screen.id === 'explore' && 'Multi-category visual grid & food/grocery tabs'}
                        {screen.id === 'product' && 'Detailed specs, discount tags & instant cart add'}
                        {screen.id === 'cart' && 'Quantity controls, coupons & bill breakdown'}
                        {screen.id === 'checkout' && 'Noida sector address & delivery slot picker'}
                        {screen.id === 'payment' && 'UPI QR, Cards, NetBanking & Demo mode'}
                        {screen.id === 'tracking' && '6-stage live fulfillment & driver tracking'}
                        {screen.id === 'account' && 'Order history, saved addresses & support'}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isCurrent ? 'text-[#d4af37] translate-x-1' : 'text-[#444444]'}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex items-center gap-3">
            <button
              onClick={() => {
                setCurrentView('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Launch Live Marketplace on Web</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Realistic Phone Device Mockup Container */}
        <div className="lg:col-span-7 flex justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[700px] bg-[#050505] rounded-[46px] p-3.5 border-4 border-[#222222] shadow-2xl ring-1 ring-white/10 flex flex-col justify-between overflow-hidden">
            {/* Phone Speaker & Dynamic Island Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#141414] rounded-full z-30 flex items-center justify-center gap-2 border border-white/5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#050505]"></div>
              <div className="w-8 h-1 bg-[#222222] rounded-full"></div>
            </div>

            {/* Phone Screen Canvas */}
            <div className="w-full h-full bg-[#0a0a0a] rounded-[36px] overflow-hidden flex flex-col justify-between relative text-slate-100 font-sans select-none border border-white/5">
              {/* Status Bar */}
              <div className="pt-2 px-6 pb-2 flex items-center justify-between text-[11px] font-semibold text-[#666666] z-20">
                <span>9:41 AM</span>
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* SCREEN CONTENT AREA (Scrollable) */}
              <div className="flex-1 overflow-y-auto px-4 pb-20 pt-1 space-y-3.5">
                {/* 1. HOME SCREEN */}
                {activeScreen === 'home' && (
                  <div className="space-y-3.5 animate-fadeIn">
                    {/* Location Bar */}
                    <div className="flex items-center justify-between bg-[#111111] p-2.5 rounded-xl border border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-[#161616] text-[#d4af37] flex items-center justify-center">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[9px] text-[#777777] uppercase font-mono font-bold">Delivery to</p>
                          <h5 className="text-xs font-bold text-white flex items-center gap-1">
                            Sector 62, Noida <ChevronRight className="w-3 h-3 text-[#d4af37]" />
                          </h5>
                        </div>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-[#161616] flex items-center justify-center text-[#d4af37] relative border border-white/5">
                        <Bell className="w-3.5 h-3.5" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] absolute top-1 right-1"></span>
                      </div>
                    </div>

                    {/* Search Mockup */}
                    <div className="relative">
                      <input
                        type="text"
                        readOnly
                        placeholder="Search 'Biryani', 'A2 Milk', 'Cleaners'..."
                        className="w-full bg-[#111111] text-xs text-[#cccccc] py-2.5 pl-8 pr-3 rounded-xl border border-white/10 focus:outline-none"
                      />
                      <Search className="w-3.5 h-3.5 text-[#666666] absolute left-2.5 top-3" />
                    </div>

                    {/* Promotional Banner */}
                    <div className="p-3 rounded-2xl bg-gradient-to-r from-[#d4af37] to-[#aa8010] text-[#0a0a0a] shadow-md">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[9px] font-black uppercase tracking-wider bg-[#0a0a0a] text-[#d4af37] px-1.5 py-0.5 rounded">
                            PROMO: WELCOME50
                          </span>
                          <h4 className="text-sm font-heading font-black mt-1">Get 50% OFF</h4>
                          <p className="text-[10px] text-[#0a0a0a]/80 font-medium">On food & grocery above ₹299</p>
                        </div>
                        <Gift className="w-8 h-8 text-[#0a0a0a]/50" />
                      </div>
                    </div>

                    {/* 3 Main Categories Buttons */}
                    <div>
                      <p className="text-[10px] font-bold text-[#666666] mb-2 uppercase tracking-wider">Categories</p>
                      <div className="grid grid-cols-3 gap-2">
                        <button 
                          onClick={() => setActiveScreen('explore')}
                          className="p-2.5 rounded-xl bg-[#111111] border border-white/5 text-center hover:border-[#d4af37]/40 cursor-pointer"
                        >
                          <span className="text-xl">🍔</span>
                          <p className="text-[11px] font-bold text-[#d4af37] mt-1">Food</p>
                        </button>
                        <button 
                          onClick={() => setActiveScreen('explore')}
                          className="p-2.5 rounded-xl bg-[#111111] border border-white/5 text-center hover:border-[#d4af37]/40 cursor-pointer"
                        >
                          <span className="text-xl">🛒</span>
                          <p className="text-[11px] font-bold text-[#d4af37] mt-1">Grocery</p>
                        </button>
                        <button 
                          onClick={() => setActiveScreen('explore')}
                          className="p-2.5 rounded-xl bg-[#111111] border border-white/5 text-center hover:border-[#d4af37]/40 cursor-pointer"
                        >
                          <span className="text-xl">🏠</span>
                          <p className="text-[11px] font-bold text-[#d4af37] mt-1">Essentials</p>
                        </button>
                      </div>
                    </div>

                    {/* Top Picks Row */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[11px] font-bold text-white flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5 text-[#d4af37]" />
                          Trending in Noida
                        </p>
                        <span onClick={() => setActiveScreen('product')} className="text-[10px] text-[#d4af37] font-bold cursor-pointer">
                          View details
                        </span>
                      </div>
                      <div 
                        onClick={() => setActiveScreen('product')}
                        className="p-2.5 rounded-xl bg-[#111111] border border-white/5 flex items-center gap-3 cursor-pointer hover:border-[#d4af37]/40"
                      >
                        <img 
                          src={INITIAL_PRODUCTS[0].image} 
                          alt="Biryani" 
                          className="w-14 h-14 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h6 className="text-xs font-bold text-white truncate">{INITIAL_PRODUCTS[0].name}</h6>
                          <p className="text-[10px] text-[#777777]">TR-WH-01 (Sector 62) • 25 mins</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-xs font-black text-[#d4af37]">₹{INITIAL_PRODUCTS[0].price}</span>
                            <span className="text-[9px] bg-[#161616] border border-[#d4af37]/40 text-[#d4af37] px-1.5 py-0.5 rounded font-bold">
                              Add +
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. EXPLORE SCREEN */}
                {activeScreen === 'explore' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Explore Categories</h4>
                      <span className="text-[10px] text-[#d4af37] font-mono">Eatohub Catalog</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div 
                        onClick={() => setActiveScreen('product')}
                        className="p-3 rounded-xl bg-[#111111] border border-white/5 space-y-1.5 cursor-pointer hover:border-[#d4af37]/40"
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80" 
                          alt="Food" 
                          className="w-full h-16 rounded-lg object-cover"
                        />
                        <h6 className="text-xs font-bold text-white">Restaurant Meals</h6>
                        <p className="text-[9px] text-[#777777]">Biryani, Thalis, Pizzas</p>
                      </div>

                      <div 
                        onClick={() => setActiveScreen('product')}
                        className="p-3 rounded-xl bg-[#111111] border border-white/5 space-y-1.5 cursor-pointer hover:border-[#d4af37]/40"
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80" 
                          alt="Grocery" 
                          className="w-full h-16 rounded-lg object-cover"
                        />
                        <h6 className="text-xs font-bold text-white">Fresh Farm Grocery</h6>
                        <p className="text-[9px] text-[#777777]">Produce, A2 Milk, Atta</p>
                      </div>

                      <div 
                        onClick={() => setActiveScreen('product')}
                        className="p-3 rounded-xl bg-[#111111] border border-white/5 space-y-1.5 cursor-pointer hover:border-[#d4af37]/40"
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=400&q=80" 
                          alt="Essentials" 
                          className="w-full h-16 rounded-lg object-cover"
                        />
                        <h6 className="text-xs font-bold text-white">Everyday Essentials</h6>
                        <p className="text-[9px] text-[#777777]">Cleaners, Care, Journals</p>
                      </div>

                      <div 
                        onClick={() => setActiveScreen('product')}
                        className="p-3 rounded-xl bg-[#111111] border border-white/5 space-y-1.5 cursor-pointer hover:border-[#d4af37]/40"
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=400&q=80" 
                          alt="Beverages" 
                          className="w-full h-16 rounded-lg object-cover"
                        />
                        <h6 className="text-xs font-bold text-white">Cold Brew & Bakery</h6>
                        <p className="text-[9px] text-[#777777]">Croissants, Arabica Coffee</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('product')}
                      className="w-full py-2 rounded-xl bg-[#161616] text-xs font-semibold text-white border border-white/10 hover:border-[#d4af37]/40 cursor-pointer"
                    >
                      Inspect Featured Item →
                    </button>
                  </div>
                )}

                {/* 3. PRODUCT DETAIL SCREEN */}
                {activeScreen === 'product' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="relative">
                      <img
                        src={INITIAL_PRODUCTS[0].image}
                        alt="Biryani"
                        className="w-full h-36 rounded-2xl object-cover"
                      />
                      <span className="absolute top-2 left-2 text-[9px] font-bold bg-[#d4af37] text-[#0a0a0a] px-2 py-0.5 rounded-full">
                        22% OFF
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <h5 className="text-sm font-bold text-white">{INITIAL_PRODUCTS[0].name}</h5>
                        <Heart className="w-4 h-4 text-rose-400" />
                      </div>
                      <p className="text-[10px] text-[#888888] mt-1">{INITIAL_PRODUCTS[0].shortDescription}</p>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#111111] border border-white/5">
                      <div>
                        <span className="text-sm font-black text-[#d4af37]">₹{INITIAL_PRODUCTS[0].price}</span>
                        <span className="text-[10px] text-[#666666] line-through ml-1.5">₹{INITIAL_PRODUCTS[0].originalPrice}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setMockCartQty(Math.max(1, mockCartQty - 1))}
                          className="w-6 h-6 rounded bg-[#181818] flex items-center justify-center text-xs text-white"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold text-white">{mockCartQty}</span>
                        <button
                          onClick={() => setMockCartQty(mockCartQty + 1)}
                          className="w-6 h-6 rounded bg-[#d4af37] text-[#0a0a0a] flex items-center justify-center text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-[10px] text-[#888888] space-y-1 bg-[#111111] p-2 rounded-lg border border-white/5">
                      <p>✓ Origin: TR-WH-01 Dark Store, Sector 62</p>
                      <p>✓ Est. Delivery: 25-35 mins in insulated box</p>
                    </div>

                    <button
                      onClick={() => setActiveScreen('cart')}
                      className="w-full py-2.5 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Proceed to Cart (₹{INITIAL_PRODUCTS[0].price * mockCartQty})</span>
                    </button>
                  </div>
                )}

                {/* 4. CART SCREEN */}
                {activeScreen === 'cart' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <h5 className="text-xs font-bold text-white">Your Eatohub Basket</h5>
                      <span className="text-[10px] text-[#d4af37] font-mono">1 Item</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#111111] border border-white/5 flex items-center gap-2.5">
                      <img src={INITIAL_PRODUCTS[0].image} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold text-white truncate">{INITIAL_PRODUCTS[0].name}</p>
                        <p className="text-[10px] text-[#d4af37] font-bold">₹{INITIAL_PRODUCTS[0].price} x {mockCartQty}</p>
                      </div>
                      <span className="text-xs font-bold text-white">₹{INITIAL_PRODUCTS[0].price * mockCartQty}</span>
                    </div>

                    {/* Applied Coupon */}
                    <div className="p-2 rounded-xl bg-[#161616] border border-[#d4af37]/30 flex items-center justify-between text-[10px]">
                      <span className="text-[#d4af37] font-bold">PROMO: WELCOME50 Applied</span>
                      <span className="text-white font-bold">-₹150</span>
                    </div>

                    {/* Bill Breakdown */}
                    <div className="p-2.5 rounded-xl bg-[#111111] border border-white/5 text-[10px] space-y-1 text-[#888888]">
                      <div className="flex justify-between">
                        <span>Item Subtotal</span>
                        <span className="text-white">₹{INITIAL_PRODUCTS[0].price * mockCartQty}</span>
                      </div>
                      <div className="flex justify-between text-[#d4af37]">
                        <span>Coupon Discount</span>
                        <span>-₹150</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span className="text-[#d4af37]">FREE</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-white/5 font-bold text-xs text-white">
                        <span>To Pay</span>
                        <span className="text-[#d4af37]">₹{Math.max(0, (INITIAL_PRODUCTS[0].price * mockCartQty) - 150)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('checkout')}
                      className="w-full py-2.5 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Proceed to Checkout →</span>
                    </button>
                  </div>
                )}

                {/* 5. CHECKOUT SCREEN */}
                {activeScreen === 'checkout' && (
                  <div className="space-y-3 animate-fadeIn">
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Delivery Address</h5>

                    <div className="p-2.5 rounded-xl bg-[#111111] border border-[#d4af37]/40 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-white">Aditya Raj (Office)</span>
                        <span className="bg-[#161616] text-[#d4af37] px-1.5 py-0.5 rounded text-[8px] font-bold border border-[#d4af37]/30">Default</span>
                      </div>
                      <p className="text-[10px] text-[#888888]">Tower 4, Sector 62 Institutional Belt, Noida 201301</p>
                      <p className="text-[10px] text-[#888888]">Phone: +91 9263770577</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#111111] border border-white/5 space-y-1 text-[10px]">
                      <span className="font-bold text-white">Delivery Preference:</span>
                      <p className="text-[#d4af37]">✓ Express 25-35 mins (Dispatched from TR-WH-01)</p>
                      <p className="text-[#888888]">✓ Contactless delivery at door</p>
                    </div>

                    <button
                      onClick={() => setActiveScreen('payment')}
                      className="w-full py-2.5 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 shadow-lg cursor-pointer"
                    >
                      <span>Select Payment Method →</span>
                    </button>
                  </div>
                )}

                {/* 6. PAYMENT SCREEN */}
                {activeScreen === 'payment' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold text-white uppercase tracking-wider">Payment Options</h5>
                      <span className="text-[9px] bg-[#161616] text-[#d4af37] px-1.5 py-0.5 rounded font-mono border border-[#d4af37]/30">Demo Mode</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      {/* UPI Option */}
                      <div 
                        onClick={() => setSelectedMockPayment('upi')}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer ${
                          selectedMockPayment === 'upi'
                            ? 'bg-[#161616] border-[#d4af37] text-white'
                            : 'bg-[#111111] border-white/5 text-[#888888]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <QrCode className="w-4 h-4 text-[#d4af37]" />
                          <div>
                            <p className="font-bold text-[11px] text-white">UPI / Instant QR</p>
                            <p className="text-[9px] text-[#777777]">GooglePay, PhonePe, Paytm</p>
                          </div>
                        </div>
                        <input type="radio" checked={selectedMockPayment === 'upi'} readOnly />
                      </div>

                      {/* Card Option */}
                      <div 
                        onClick={() => setSelectedMockPayment('card')}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer ${
                          selectedMockPayment === 'card'
                            ? 'bg-[#161616] border-[#d4af37] text-white'
                            : 'bg-[#111111] border-white/5 text-[#888888]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-[#d4af37]" />
                          <div>
                            <p className="font-bold text-[11px] text-white">Credit / Debit Card</p>
                            <p className="text-[9px] text-[#777777]">Visa, Mastercard, RuPay</p>
                          </div>
                        </div>
                        <input type="radio" checked={selectedMockPayment === 'card'} readOnly />
                      </div>

                      {/* Cash on Delivery */}
                      <div 
                        onClick={() => setSelectedMockPayment('cod')}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer ${
                          selectedMockPayment === 'cod'
                            ? 'bg-[#161616] border-[#d4af37] text-white'
                            : 'bg-[#111111] border-white/5 text-[#888888]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-[#d4af37]" />
                          <div>
                            <p className="font-bold text-[11px] text-white">Cash on Delivery</p>
                            <p className="text-[9px] text-[#777777]">Pay at doorstep</p>
                          </div>
                        </div>
                        <input type="radio" checked={selectedMockPayment === 'cod'} readOnly />
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('tracking')}
                      className="w-full py-2.5 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 shadow-lg cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Confirm Order (Demo)</span>
                    </button>
                  </div>
                )}

                {/* 7. ORDER TRACKING SCREEN */}
                {activeScreen === 'tracking' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="p-2.5 rounded-xl bg-[#161616] border border-[#d4af37]/40 text-center">
                      <span className="text-[9px] font-mono text-[#d4af37] font-bold uppercase">Order #TR-EH-98210</span>
                      <h5 className="text-xs font-bold text-white mt-0.5">Arriving in ~20 Mins</h5>
                      <p className="text-[9px] text-[#888888]">Dispatched from TR-WH-01 Sector 62</p>
                    </div>

                    <div className="space-y-2 text-[10px]">
                      <div className="flex items-center gap-2 text-[#d4af37]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-bold text-white">Order Confirmed</span>
                        <span className="text-[#666666] text-[9px] ml-auto">10:45 AM</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#d4af37]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-bold text-white">Preparing & Packed</span>
                        <span className="text-[#666666] text-[9px] ml-auto">10:52 AM</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#d4af37]">
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-[#d4af37] flex items-center justify-center text-[7px] font-bold">●</span>
                        <span className="font-bold text-white">Out for Delivery</span>
                        <span className="text-[#d4af37] text-[9px] ml-auto">In Transit</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#555555]">
                        <span className="w-3.5 h-3.5 rounded-full border border-white/10"></span>
                        <span>Delivered</span>
                        <span className="text-[#555555] text-[9px] ml-auto">Est 11:10 AM</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('account')}
                      className="w-full py-2 rounded-xl bg-[#161616] text-[#cccccc] text-xs font-semibold border border-white/10 cursor-pointer"
                    >
                      View Account & History →
                    </button>
                  </div>
                )}

                {/* 8. ACCOUNT SCREEN */}
                {activeScreen === 'account' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#111111] border border-white/5">
                      <div className="w-10 h-10 rounded-full bg-[#d4af37] text-[#0a0a0a] flex items-center justify-center font-bold text-sm">
                        AR
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white">{OFFICIAL_INFO.founderName}</h5>
                        <p className="text-[9px] text-[#888888]">{OFFICIAL_INFO.founderPhone}</p>
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-[#111111] border border-white/5 space-y-1.5 text-xs text-[#cccccc]">
                      <div className="flex items-center justify-between p-1.5 hover:bg-[#161616] rounded cursor-pointer">
                        <span>📦 Past Orders (3)</span>
                        <ChevronRight className="w-3 h-3 text-[#666666]" />
                      </div>
                      <div className="flex items-center justify-between p-1.5 hover:bg-[#161616] rounded cursor-pointer">
                        <span>❤️ Saved Wishlist</span>
                        <ChevronRight className="w-3 h-3 text-[#666666]" />
                      </div>
                      <div className="flex items-center justify-between p-1.5 hover:bg-[#161616] rounded cursor-pointer">
                        <span>📍 Delivery Addresses (2)</span>
                        <ChevronRight className="w-3 h-3 text-[#666666]" />
                      </div>
                      <div className="flex items-center justify-between p-1.5 hover:bg-[#161616] rounded cursor-pointer">
                        <span>💬 Helpdesk & Support</span>
                        <ChevronRight className="w-3 h-3 text-[#666666]" />
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveScreen('home')}
                      className="w-full py-2 rounded-xl bg-[#d4af37] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider cursor-pointer"
                    >
                      Back to Eatohub Home
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom App Navigation Bar (Fixed in phone mockup) */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#0a0a0a] border-t border-white/5 px-4 flex items-center justify-between text-[9px] text-[#777777] z-30">
                <button
                  onClick={() => setActiveScreen('home')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${activeScreen === 'home' ? 'text-[#d4af37] font-bold' : 'hover:text-white'}`}
                >
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </button>

                <button
                  onClick={() => setActiveScreen('explore')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${activeScreen === 'explore' ? 'text-[#d4af37] font-bold' : 'hover:text-white'}`}
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore</span>
                </button>

                <button
                  onClick={() => setActiveScreen('cart')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${activeScreen === 'cart' ? 'text-[#d4af37] font-bold' : 'hover:text-white'}`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Cart</span>
                </button>

                <button
                  onClick={() => setActiveScreen('tracking')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${activeScreen === 'tracking' ? 'text-[#d4af37] font-bold' : 'hover:text-white'}`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Track</span>
                </button>

                <button
                  onClick={() => setActiveScreen('account')}
                  className={`flex flex-col items-center gap-0.5 cursor-pointer ${activeScreen === 'account' ? 'text-[#d4af37] font-bold' : 'hover:text-white'}`}
                >
                  <User className="w-4 h-4" />
                  <span>Account</span>
                </button>
              </div>

              {/* Bottom Home Indicator Bar */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-28 h-1 bg-[#333333] rounded-full z-40"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
