import React from 'react';
import { Sparkles, Sliders, ArrowRight } from 'lucide-react';
import { MenuItem } from '../../types';
import { StarRating } from '../common/StarRating';

const FALLBACK_DISH_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';

export interface DishCardProps {
  item: MenuItem;
  variant?: 'featured' | 'special' | 'regular';
  isSelected?: boolean;
  onCustomize: (item: MenuItem, e?: React.MouseEvent<HTMLElement>) => void;
  onFloatToHero?: (item: MenuItem, e: React.MouseEvent<HTMLElement>) => void;
}

export const DishCard: React.FC<DishCardProps> = ({
  item,
  variant = 'regular',
  isSelected = false,
  onCustomize,
  onFloatToHero
}) => {
  if (variant === 'featured') {
    return (
      <div className="bg-[#162319] hover:bg-white/[0.07] backdrop-blur-md rounded-[28px] p-5 pt-28 shadow-lg shadow-black/30 transition-all duration-300 flex flex-col items-center text-center relative border border-white/10 hover:border-white/20 group hover:-translate-y-1.5">
        {/* Soft Warm Ambient Glow behind dish */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-amber-500/10 blur-xl pointer-events-none" />

        {/* Protruding Circular Dish Photo with Subtle Crisp Ring */}
        <div
          onClick={(e) => onCustomize(item, e)}
          className={`w-36 h-36 rounded-full p-2 bg-[#162319] border-2 border-white/15 ring-2 ring-white/10 shadow-xl absolute -top-18 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[0_20px_35px_rgba(0,0,0,0.5)] ${
            isSelected ? 'scale-110 -translate-y-4 ring-4 ring-lime-400' : ''
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover rounded-full bg-[#0F1710] transition-transform duration-500 group-hover:rotate-6"
          />
          <button
            type="button"
            onClick={(e) => onFloatToHero?.(item, e)}
            title="Float this dish into the Hero Bowl"
            className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0F1710] border border-white/20 text-stone-200 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 hover:bg-lime-400 hover:text-stone-950"
          >
            <Sparkles className="w-3 h-3 text-amber-400" /> Float
          </button>
        </div>

        {/* Dish Title with 2-line wrap and min-height to prevent truncation */}
        <h3 className="text-base sm:text-lg font-bold text-stone-100 mt-2 group-hover:text-amber-400 transition-colors line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
          {item.name}
        </h3>

        <StarRating reviews={item.reviews} />

        <p className="text-xs text-stone-300 leading-relaxed mt-2.5 mb-5 px-1 line-clamp-2">
          {item.description}
        </p>

        {/* De-saturated Subtle Outlined Badge */}
        <span className="border border-stone-600/40 bg-stone-900/30 text-stone-300 text-xs px-2.5 py-0.5 rounded-full mb-3 inline-flex items-center gap-1">
          ✦ Custom Portions &amp; Extras
        </span>

        {/* Price Pill + Buy Now / Customize Pill Button */}
        <div className="mt-auto w-full flex items-center justify-between gap-2 pt-3 border-t border-white/10">
          <span className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-bold text-stone-100">
            ${Number(item.price).toFixed(2)}
          </span>

          <button
            onClick={() => onCustomize(item)}
            className="px-4 py-1.5 rounded-full bg-lime-400 hover:bg-lime-300 text-stone-950 text-xs font-semibold transition shadow-sm hover:shadow-md cursor-pointer flex items-center gap-1"
          >
            <span>Customize</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'special') {
    return (
      <div className="bg-[#162319] hover:bg-white/[0.07] backdrop-blur-md rounded-[28px] p-6 pt-30 shadow-lg shadow-black/30 transition relative border border-white/10 hover:border-white/20 group hover:-translate-y-1.5">
        {/* Soft Warm Ambient Glow */}
        <div className="absolute top-2 right-4 w-44 h-44 rounded-full bg-amber-500/10 blur-xl pointer-events-none" />

        {/* Offset Top-Right Circular Dish Image */}
        <div
          onClick={(e) => onCustomize(item, e)}
          className={`w-42 h-42 rounded-full p-2.5 bg-[#162319] border-2 border-white/15 ring-2 ring-white/10 shadow-xl absolute -top-16 right-5 cursor-pointer transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-[0_22px_38px_rgba(0,0,0,0.5)] ${
            isSelected ? 'scale-110 -translate-y-4 ring-4 ring-lime-400' : ''
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover rounded-full bg-[#0F1710] transition-transform duration-500 group-hover:rotate-6"
          />
          <button
            type="button"
            onClick={(e) => onFloatToHero?.(item, e)}
            title="Float this dish into the Hero Bowl"
            className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0F1710] border border-white/20 text-stone-200 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 hover:bg-lime-400 hover:text-stone-950"
          >
            <Sparkles className="w-3 h-3 text-amber-400" /> Float to Hero
          </button>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-stone-100 mt-2 group-hover:text-amber-400 transition-colors line-clamp-2 min-h-[2.5rem]">
          {item.name}
        </h3>

        <StarRating reviews={item.reviews} className="flex items-center gap-1 mt-2" textSize="text-xs" />

        <p className="text-xs text-stone-300 leading-relaxed mt-3 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* De-saturated Outlined Badge */}
        <span className="border border-stone-600/40 bg-stone-900/30 text-stone-300 text-xs px-2.5 py-0.5 rounded-full mb-3 inline-flex items-center gap-1 self-start">
          ✦ Custom Portions &amp; Extras
        </span>

        {/* Price Pill + Buy Now / Customize Pill Button */}
        <div className="mt-auto w-full flex items-center justify-between gap-2 sm:gap-3 pt-3 border-t border-white/10">
          <span className="px-3.5 sm:px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-bold text-stone-100 shrink-0">
            ${Number(item.price).toFixed(2)}
          </span>

          <button
            onClick={() => onCustomize(item)}
            className="px-4 sm:px-5 py-2 rounded-full bg-lime-400 hover:bg-lime-300 text-stone-950 text-xs font-semibold transition shadow-sm hover:shadow-md cursor-pointer flex items-center gap-1"
          >
            <span>Customize</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // Regular Variant (Default)
  return (
    <div className="bg-[#162319] hover:bg-white/[0.07] backdrop-blur-md rounded-[28px] p-6 pt-[124px] shadow-lg shadow-black/30 transition-all duration-300 flex flex-col items-center text-center relative border border-white/10 hover:border-white/20 group hover:-translate-y-1.5">
      {/* Soft Warm Ambient Glow behind circular dish */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-amber-500/10 blur-xl pointer-events-none" />

      {/* Protruding Circular Dish Photo with Floating Elevation */}
      <div
        onClick={(e) => onCustomize(item, e)}
        className={`w-44 h-44 rounded-full p-2.5 bg-[#162319] border-2 border-white/15 ring-2 ring-white/10 shadow-xl absolute -top-20 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-[0_24px_40px_rgba(0,0,0,0.5)] ${
          isSelected ? 'scale-110 -translate-y-4 ring-4 ring-lime-400' : ''
        }`}
      >
        <img
          src={item.image || FALLBACK_DISH_IMAGE}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_DISH_IMAGE;
          }}
          className="w-full h-full object-cover rounded-full bg-[#0F1710] transition-transform duration-500 group-hover:rotate-6"
        />
        <button
          type="button"
          onClick={(e) => onFloatToHero?.(item, e)}
          title="Float this dish into the Hero Bowl"
          className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0F1710] border border-white/20 text-stone-200 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 hover:bg-lime-400 hover:text-stone-950"
        >
          <Sparkles className="w-3 h-3 text-amber-400" /> Float to Hero
        </button>
      </div>

      {/* Dish Title with 2-line wrap and min-height to eliminate truncation */}
      <h3 className="text-base sm:text-lg font-bold text-stone-100 mt-1 group-hover:text-amber-400 transition-colors line-clamp-2 min-h-[2.5rem] max-w-[220px] flex items-center justify-center">
        {item.name}
      </h3>

      <StarRating
        reviews={item.reviews}
        className="flex items-center justify-center gap-1 mt-2"
        textSize="text-xs"
      />

      <p className="text-xs text-stone-300 leading-relaxed mt-2.5 mb-4 px-2 line-clamp-2">
        {item.description}
      </p>

      {/* De-saturated Subtle Outlined Badge */}
      <span className="border border-stone-600/40 bg-stone-900/30 text-stone-300 text-xs px-3 py-1 rounded-full mb-3 inline-flex items-center gap-1.5">
        <Sliders className="w-3 h-3 text-amber-400" />
        <span>Custom Portions &amp; Extras</span>
      </span>

      {/* Price Pill + Buy Now / Customize Pill Button */}
      <div className="mt-auto w-full flex items-center justify-between gap-2 sm:gap-3 px-1 sm:px-2 pt-3 border-t border-white/10">
        <span className="px-3.5 sm:px-5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-bold text-stone-100 shrink-0">
          ${Number(item.price).toFixed(2)}
        </span>

        <button
          onClick={() => onCustomize(item)}
          className="px-4 sm:px-6 py-2 rounded-full bg-lime-400 hover:bg-lime-300 text-stone-950 text-xs font-semibold transition shadow-sm hover:shadow-md cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <span>Customize</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default DishCard;
