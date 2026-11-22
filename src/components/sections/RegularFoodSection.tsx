import React from 'react';
import {
  UtensilsCrossed,
  Flame,
  Pizza,
  Salad,
  Soup,
  Cake,
  Coffee,
  Utensils,
  Search,
  X,
  Sparkles,
} from 'lucide-react';
import { MenuItem } from '../../types';
import { DishCard } from '../cards/DishCard';
import {
  BasilLeaf,
  CherryTomato,
  RosemaryBranch,
  FloatingIngredientParticles,
} from '../common/BotanicalDecorations';

export interface RegularFoodSectionProps {
  regularItems: MenuItem[];
  categories?: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  selectedCardId: string | null;
  onCustomizeDish: (dish: MenuItem, e?: React.MouseEvent<HTMLElement>) => void;
  onFloatCardToHero?: (item: MenuItem, e: React.MouseEvent<HTMLElement>) => void;
  isLoading?: boolean;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

const DEFAULT_CATEGORIES = [
  'All',
  'Burger',
  'Pizza',
  'Bowls & Salads',
  'Pasta',
  'Desserts',
  'Beverages',
];

const getCategoryIcon = (category: string) => {
  const norm = category.toLowerCase();
  if (norm === 'all') return UtensilsCrossed;
  if (norm.includes('burger')) return Flame;
  if (norm.includes('pizza')) return Pizza;
  if (norm.includes('salad') || norm.includes('bowl')) return Salad;
  if (norm.includes('pasta')) return Soup;
  if (norm.includes('dessert') || norm.includes('cake') || norm.includes('sweet')) return Cake;
  if (norm.includes('beverage') || norm.includes('drink') || norm.includes('coffee')) return Coffee;
  return Utensils;
};

export const RegularFoodSection: React.FC<RegularFoodSectionProps> = ({
  regularItems,
  categories = DEFAULT_CATEGORIES,
  activeCategory,
  onCategoryChange,
  selectedCardId,
  onCustomizeDish,
  onFloatCardToHero,
  isLoading = false,
  searchQuery = '',
  onSearchChange,
}) => {
  return (
    <section id="regular-food" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
      {/* Botanical Margin Accents */}
      <div className="absolute top-8 -left-8 pointer-events-none opacity-45 hidden xl:block animate-float-slow">
        <BasilLeaf size={76} rotation={-30} />
      </div>
      <div className="absolute top-28 -right-6 pointer-events-none opacity-45 hidden xl:block animate-float-medium">
        <CherryTomato size={46} rotation={20} />
      </div>
      <div className="absolute top-1/2 -left-10 pointer-events-none opacity-35 hidden xl:block animate-float-sway">
        <RosemaryBranch size={82} rotation={45} />
      </div>
      <FloatingIngredientParticles count={6} />

      {/* Header Banner */}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-stone-600/40 bg-stone-900/30 text-stone-300 text-xs font-medium mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>ORGANIC ARTISAN MENU</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-stone-100 uppercase font-display">
          OUR REGULAR <span className="text-lime-400">FOOD MENU</span>
        </h2>
        <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto mt-3 leading-relaxed">
          Crafted to order using fresh organic ingredients, slow-simmered sauces, and pure love. Select any category or filter below to customize your meal!
        </p>

        {/* Integrated Real-time Search Input Bar */}
        {onSearchChange && (
          <div className="max-w-md mx-auto mt-6">
            <div className="relative flex items-center bg-[#162319] hover:bg-white/[0.07] rounded-full border border-white/15 shadow-inner px-4 py-2.5 focus-within:border-lime-400/60 focus-within:ring-2 focus-within:ring-lime-400/20 transition-all">
              <Search className="w-4 h-4 text-amber-400 mr-2.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search meals, ingredients, pasta, pizza..."
                className="w-full bg-transparent text-xs sm:text-sm text-stone-100 placeholder:text-stone-400 focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  title="Clear search"
                  className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 hover:text-stone-100 flex items-center justify-center transition cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-[11px] font-bold text-stone-400 ml-3 pl-3 border-l border-white/10 shrink-0">
                {regularItems.length} {regularItems.length === 1 ? 'Dish' : 'Dishes'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Category Filter Pills with Icons */}
      <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-24">
        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat);
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs transition-all duration-200 cursor-pointer flex items-center gap-2 group ${
                isActive
                  ? 'bg-lime-400 text-stone-950 shadow-lg shadow-lime-400/20 scale-105 font-bold'
                  : 'bg-[#162319] border border-white/10 text-stone-300 hover:border-white/20 hover:text-stone-100 hover:bg-white/[0.07] backdrop-blur-md'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  isActive ? 'text-stone-950' : 'text-amber-400 group-hover:scale-110 transition-transform'
                }`}
              />
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Loading Skeletons */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 gap-y-24">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-[#162319] rounded-[28px] p-6 pt-30 shadow-lg border border-white/10 flex flex-col items-center text-center relative animate-pulse"
            >
              {/* Protruding circular placeholder */}
              <div className="w-46 h-46 rounded-full p-2.5 bg-[#0F1710] border-2 border-white/10 absolute -top-22 left-1/2 -translate-x-1/2 shadow-md" />

              <div className="h-5 bg-white/15 rounded-full w-3/4 mt-2" />
              <div className="h-3 bg-white/10 rounded-full w-1/3 mt-2" />
              <div className="h-3 bg-white/10 rounded-full w-full mt-3" />
              <div className="h-3 bg-white/10 rounded-full w-4/5 mt-1.5 mb-6" />

              <div className="mt-auto w-full flex items-center justify-between gap-3 px-2">
                <div className="h-7 bg-white/15 rounded-full w-16" />
                <div className="h-8 bg-white/15 rounded-full w-24" />
              </div>
            </div>
          ))}
        </div>
      ) : regularItems.length === 0 ? (
        /* Friendly Empty State */
        <div className="bg-[#293728] rounded-3xl p-10 max-w-lg mx-auto text-center border border-white/12 shadow-xl space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#202F1D] text-[#8BD448] border border-white/10 flex items-center justify-center mx-auto shadow-xs">
            <UtensilsCrossed className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">
              No Dishes Found
            </h3>
            <p className="text-xs sm:text-sm text-[#C5CCBF] mt-1.5 leading-relaxed">
              {searchQuery
                ? `No meals matched "${searchQuery}". Try a different keyword or reset search!`
                : activeCategory !== 'All'
                ? `No dishes currently available in the "${activeCategory}" category. Try selecting another category or check back soon!`
                : 'Our chefs are currently preparing fresh delicious dishes. Please check back shortly!'}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            {searchQuery && onSearchChange && (
              <button
                onClick={() => onSearchChange('')}
                className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition cursor-pointer"
              >
                Clear Search
              </button>
            )}
            {activeCategory !== 'All' && (
              <button
                onClick={() => onCategoryChange('All')}
                className="px-6 py-2 rounded-full bg-[#8BD448] hover:bg-[#A0D65B] text-[#1B2819] text-xs font-bold transition shadow-sm cursor-pointer"
              >
                View All Dishes
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Regular Food Grid of Protruding Circular Cards */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 gap-y-24">
          {regularItems.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              variant="regular"
              isSelected={selectedCardId === item.id}
              onCustomize={onCustomizeDish}
              onFloatToHero={onFloatCardToHero}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default RegularFoodSection;
