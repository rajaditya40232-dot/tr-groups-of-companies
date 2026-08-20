import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Utensils, 
  Store, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Leaf, 
  ShieldCheck,
  PackageCheck
} from 'lucide-react';

export const EatohubCategories: React.FC = () => {
  const { navigateToShopCategory } = useApp();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10" id="eatohub-categories-section">
      <div className="space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-white/10 text-[#d4af37] text-[10px] font-semibold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Multi-Category Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white tracking-tight">
            WHAT CAN YOU GET ON EATOHUB?
          </h2>
          <p className="text-sm sm:text-base text-[#888888]">
            A seamless bridge between high-quality local cuisine, fresh organic farm produce, and daily household essentials.
          </p>
        </div>

        {/* 1. FOOD ON EATOHUB */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/40 shadow-2xl space-y-8 transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#d4af37] font-bold text-xs uppercase tracking-wider">
                <Utensils className="w-4 h-4" />
                <span>Restaurant Dining & Hot Kitchens</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white mt-1">
                FOOD ON EATOHUB
              </h3>
              <p className="text-xs sm:text-sm text-[#888888] mt-1 max-w-2xl">
                From slow-cooked Awadhi handi biryanis to woodfired artisanal pizzas, gourmet burgers, and local street delicacies.
              </p>
            </div>

            <button
              onClick={() => navigateToShopCategory('food')}
              id="cat-btn-explore-food"
              className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer shadow-lg"
            >
              <span>Explore Food</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Food Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {[
              { name: 'Awadhi Biryani & Rice', tag: 'Royal Feasts', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80' },
              { name: 'North Indian & Thalis', tag: 'Comfort Gravies', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80' },
              { name: 'Woodfired Pizzas', tag: 'Artisan Sourdough', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80' },
              { name: 'Gourmet Burgers & Fries', tag: 'Smoky BBQ', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
              { name: 'Steamed Momos & Snacks', tag: 'Quick Bites', img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80' }
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigateToShopCategory('food')}
                className="group relative rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer transition-all"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider">{item.tag}</span>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#d4af37] transition-colors mt-0.5 truncate">
                    {item.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. GROCERY ON EATOHUB */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/40 shadow-2xl space-y-8 transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#d4af37] font-bold text-xs uppercase tracking-wider">
                <Store className="w-4 h-4" />
                <span>Farm-Fresh Produce & Daily Staples</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white mt-1">
                GROCERY ON EATOHUB
              </h3>
              <p className="text-xs sm:text-sm text-[#888888] mt-1 max-w-2xl">
                Grade-A farm tomatoes, GI-tagged Alphonso mangoes, pure A2 Gir cow milk, cold-pressed oils, and stone-ground flours.
              </p>
            </div>

            <button
              onClick={() => navigateToShopCategory('grocery')}
              id="cat-btn-explore-grocery"
              className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer shadow-lg"
            >
              <span>Shop Groceries</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grocery Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
            {[
              { name: 'Fresh Farm Produce', tag: 'Hydroponic & Clean', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80' },
              { name: 'Seasonal Mangoes & Fruit', tag: 'GI Tagged Alphonso', img: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80' },
              { name: 'A2 Gir Cow Milk & Dairy', tag: 'Chilled Daily', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80' },
              { name: 'Stone Ground Atta', tag: '100% Sharbati', img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80' },
              { name: 'Cold-Pressed Oils & Ghee', tag: 'Kachi Ghani Mustard', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80' }
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigateToShopCategory('grocery')}
                className="group relative rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer transition-all"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider">{item.tag}</span>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#d4af37] transition-colors mt-0.5 truncate">
                    {item.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. EVERYDAY ESSENTIALS */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#111111] border border-white/10 hover:border-[#d4af37]/40 shadow-2xl space-y-8 transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#d4af37] font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Household, Personal Care & Stationery</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white mt-1">
                EVERYDAY ESSENTIALS
              </h3>
              <p className="text-xs sm:text-sm text-[#888888] mt-1 max-w-2xl">
                Eco-enzyme surface cleaners, pure virgin coconut oils, executive notebooks, and thermal vacuum flasks.
              </p>
            </div>

            <button
              onClick={() => navigateToShopCategory('essentials')}
              id="cat-btn-explore-essentials"
              className="px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e2c25d] text-[#0a0a0a] font-bold text-xs flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer shadow-lg"
            >
              <span>Explore Essentials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Essentials Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {[
              { name: 'Eco-Enzyme Cleaners', tag: 'Plant-Based Home Care', img: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=400&q=80' },
              { name: 'Virgin Coconut Oil', tag: '100% Raw Cold-Pressed', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80' },
              { name: 'Executive A5 Notebooks', tag: '100 GSM Ivory Pages', img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=400&q=80' },
              { name: 'Insulated Thermal Flasks', tag: 'Grade 304 Stainless', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80' }
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigateToShopCategory('essentials')}
                className="group relative rounded-2xl overflow-hidden bg-[#0a0a0a] border border-white/5 hover:border-[#d4af37]/40 cursor-pointer transition-all"
              >
                <div className="h-28 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider">{item.tag}</span>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#d4af37] transition-colors mt-0.5 truncate">
                    {item.name}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
