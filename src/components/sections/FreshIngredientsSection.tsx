import React from 'react';
import { Leaf, Sparkles, Sun, Droplets } from 'lucide-react';

export const FreshIngredientsSection: React.FC = () => {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-20 overflow-hidden">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#293728] text-[#8BC849] border border-white/12 text-xs font-bold uppercase tracking-wider mb-3">
          <Leaf className="w-3.5 h-3.5 text-[#8BC849]" />
          <span>Honest Sourcing</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-display">
          Freshness You Can Taste
        </h2>
        <p className="text-sm sm:text-base text-[#C5CCBF] mt-3 leading-relaxed">
          We believe extraordinary meals begin long before the pan is heated. We source directly from local farms, selecting produce at the peak of flavor and texture.
        </p>
      </div>

      {/* 3 Editorial Ingredient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1: Heirloom Produce */}
        <div className="bg-[#293728] rounded-3xl overflow-hidden shadow-lg border border-white/12 hover:border-[#8BC849]/40 hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1">
          <div className="relative h-64 overflow-hidden bg-[#202F1D]">
            <img
              src="/images/fresh-organic-ingredients.jpg"
              alt="Fresh heirloom vegetables and organic tomatoes"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute top-4 left-4 bg-[#202F1D]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-white/15 shadow-sm flex items-center gap-1.5">
              <Sun className="w-3 h-3 text-[#8BC849]" />
              <span>Daily Farm Harvest</span>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#8BC849] transition-colors">
                Heirloom Produce &amp; Greens
              </h3>
              <p className="text-xs sm:text-sm text-[#929D91] mt-2 leading-relaxed">
                Sun-ripened tomatoes, crisp wild arugula, and sweet peppers hand-selected from regional growers every morning. Never frozen, never preserved.
              </p>
            </div>
            <div className="pt-3 border-t border-white/10 text-xs font-semibold text-[#8BC849]">
              ✦ Delivered fresh 7 days a week
            </div>
          </div>
        </div>

        {/* Card 2: 24h Cold Fermented Dough */}
        <div className="bg-[#293728] rounded-3xl overflow-hidden shadow-lg border border-white/12 hover:border-[#8BC849]/40 hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1">
          <div className="relative h-64 overflow-hidden bg-[#202F1D]">
            <img
              src="/images/chef-dough-prep.jpg"
              alt="Artisan sourdough pizza dough being hand kneaded"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute top-4 left-4 bg-[#202F1D]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-white/15 shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#8BC849]" />
              <span>Slow Fermentation</span>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#8BC849] transition-colors">
                24-Hour Fermented Dough
              </h3>
              <p className="text-xs sm:text-sm text-[#929D91] mt-2 leading-relaxed">
                Natural sourdough starters, unbleached stoneground flours, and a full day of cold maturation produce an airy, digestible crust with complex artisan aroma.
              </p>
            </div>
            <div className="pt-3 border-t border-white/10 text-xs font-semibold text-[#8BC849]">
              ✦ Light, blistered &amp; easy to digest
            </div>
          </div>
        </div>

        {/* Card 3: Scratch Sauces & Pure Oils */}
        <div className="bg-[#293728] rounded-3xl overflow-hidden shadow-lg border border-white/12 hover:border-[#8BC849]/40 hover:shadow-xl transition-all duration-300 group flex flex-col hover:-translate-y-1">
          <div className="relative h-64 overflow-hidden bg-[#202F1D]">
            <img
              src="/images/fresh-herbs-harvest.jpg"
              alt="Fresh aromatic basil, garlic and cold pressed olive oil"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute top-4 left-4 bg-[#202F1D]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-white border border-white/15 shadow-sm flex items-center gap-1.5">
              <Droplets className="w-3 h-3 text-[#8BC849]" />
              <span>Small-Batch Sauces</span>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-[#8BC849] transition-colors">
                Cold-Pressed &amp; Scratch-Made
              </h3>
              <p className="text-xs sm:text-sm text-[#929D91] mt-2 leading-relaxed">
                Extra virgin olive oil, sweet Italian basil, and roasted garlic confit simmered slowly to create sauces with vibrant depth and pure natural flavors.
              </p>
            </div>
            <div className="pt-3 border-t border-white/10 text-xs font-semibold text-[#8BC849]">
              ✦ Zero artificial additives or thickeners
            </div>
          </div>
        </div>
      </div>

      {/* Freshness Commitment Bar */}
      <div className="mt-14 bg-[#202F1D] border border-white/12 rounded-2xl p-6 sm:p-8 flex flex-wrap items-center justify-around gap-6 text-center shadow-lg">
        <div>
          <span className="block text-2xl sm:text-3xl font-black text-[#8BC849]">100%</span>
          <span className="text-xs sm:text-sm font-semibold text-[#C5CCBF]">Fresh Daily Prep</span>
        </div>
        <div className="hidden sm:block w-px h-10 bg-white/10" />
        <div>
          <span className="block text-2xl sm:text-3xl font-black text-[#8BC849]">24 Hours</span>
          <span className="text-xs sm:text-sm font-semibold text-[#C5CCBF]">Cold Fermentation</span>
        </div>
        <div className="hidden sm:block w-px h-10 bg-white/10" />
        <div>
          <span className="block text-2xl sm:text-3xl font-black text-[#8BC849]">Zero</span>
          <span className="text-xs sm:text-sm font-semibold text-[#C5CCBF]">Artificial Additives</span>
        </div>
        <div className="hidden sm:block w-px h-10 bg-white/10" />
        <div>
          <span className="block text-2xl sm:text-3xl font-black text-[#8BC849]">Local</span>
          <span className="text-xs sm:text-sm font-semibold text-[#C5CCBF]">Organic Partner Farms</span>
        </div>
      </div>
    </section>
  );
};

export default FreshIngredientsSection;
