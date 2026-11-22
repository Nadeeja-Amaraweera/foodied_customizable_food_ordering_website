import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Pizza, Salad, Soup, Cake, Coffee, ArrowRight, Sparkles } from 'lucide-react';
import { BasilLeaf, CherryTomato, RosemaryBranch } from '../common/BotanicalDecorations';

interface CategoryItem {
  id: string;
  name: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
  highlight: string;
  accentColor: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'burgers',
    name: 'Artisan Burgers',
    category: 'Burger',
    icon: Flame,
    tagline: 'Smoked & Flame-Grilled',
    highlight: 'Prime Angus & Truffle',
    accentColor: '#8BD448',
  },
  {
    id: 'pizza',
    name: 'Woodfired Pizza',
    category: 'Pizza',
    icon: Pizza,
    tagline: 'Crisp Sourdough Crust',
    highlight: 'San Marzano Sauce',
    accentColor: '#8BD448',
  },
  {
    id: 'bowls',
    name: 'Bowls & Salads',
    category: 'Bowls & Salads',
    icon: Salad,
    tagline: 'Farm-to-Bowl Nutrition',
    highlight: 'Fresh Superfood Greens',
    accentColor: '#8BD448',
  },
  {
    id: 'pasta',
    name: 'Gourmet Pasta',
    category: 'Pasta',
    icon: Soup,
    tagline: 'Artisan Bronze-Die Pasta',
    highlight: 'Aromatic Herb Infusions',
    accentColor: '#8BD448',
  },
  {
    id: 'desserts',
    name: 'Artisan Desserts',
    category: 'Desserts',
    icon: Cake,
    tagline: 'Sweet Indulgences',
    highlight: 'Handcrafted Patisserie',
    accentColor: '#8BD448',
  },
  {
    id: 'beverages',
    name: 'Fresh Beverages',
    category: 'Beverages',
    icon: Coffee,
    tagline: 'Cold Pressed & Brewed',
    highlight: 'Pure Botanical Elixirs',
    accentColor: '#8BD448',
  },
];

export const FoodCategoriesSection: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectCategory = (cat: string) => {
    navigate(`/menu?category=${encodeURIComponent(cat)}`);
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
      {/* Decorative Botanical Flourishes in Margins */}
      <div className="absolute -top-6 -left-4 pointer-events-none opacity-40 hidden lg:block animate-float-slow">
        <BasilLeaf size={52} rotation={-15} />
      </div>
      <div className="absolute -bottom-8 right-6 pointer-events-none opacity-35 hidden lg:block animate-float-medium">
        <CherryTomato size={36} rotation={25} />
      </div>

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-stone-600/40 bg-stone-900/30 text-stone-300 text-xs font-medium mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>ORGANIC SELECTION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-100 tracking-tight uppercase">
            EXPLORE BY <span className="text-lime-400">CATEGORY</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 max-w-lg mt-2 leading-relaxed">
            Handcrafted recipes prepared fresh daily with 100% farm-sourced organic ingredients and pure love.
          </p>
        </div>

        <button
          onClick={() => navigate('/menu')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-300 hover:text-lime-400 transition group self-start md:self-end cursor-pointer"
        >
          <span>Browse Complete Menu</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 lg:gap-5">
        {CATEGORIES.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectCategory(item.category)}
              className="bg-[#162319] hover:bg-white/[0.07] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-white/20 shadow-lg shadow-black/30 transition-all duration-300 transform hover:-translate-y-1.5 text-left group flex flex-col justify-between cursor-pointer relative overflow-hidden"
            >
              {/* Subtle Ambient Radial Glow on Hover */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-amber-500/0 group-hover:bg-amber-500/10 blur-xl transition-all duration-500 pointer-events-none" />

              <div>
                {/* Icon Container */}
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 group-hover:bg-lime-400 group-hover:text-stone-950 transition-all duration-300 shadow-sm">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Category Name */}
                <h3 className="text-sm sm:text-base font-bold text-stone-100 group-hover:text-amber-400 transition-colors leading-tight">
                  {item.name}
                </h3>

                {/* Tagline / Subtitle */}
                <p className="text-[11px] text-stone-300 mt-1 line-clamp-1">
                  {item.tagline}
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-3 mt-3 border-t border-white/08 flex items-center justify-between text-[10px] sm:text-[11px] font-medium text-stone-300">
                <span className="truncate max-w-[85px] sm:max-w-[100px] text-stone-300 group-hover:text-stone-100 transition-colors">
                  {item.highlight}
                </span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 text-lime-400" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FoodCategoriesSection;

