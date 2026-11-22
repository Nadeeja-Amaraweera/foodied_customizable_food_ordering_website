import React from 'react';
import { Sparkles } from 'lucide-react';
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
      <div className="bg-[#293728] rounded-[26px] p-5 pt-24 shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(139,200,73,0.15)] transition-all duration-300 flex flex-col items-center text-center relative border border-white/12 hover:border-[#8BC849]/40 group hover:-translate-y-1">
        {/* Protruding Circular Dish Photo with Green Ring & Floating Elevation */}
        <div
          onClick={(e) => onCustomize(item, e)}
          className={`w-36 h-36 rounded-full p-2 bg-[#202F1D] ring-2 ring-[#8BC849]/60 shadow-xl absolute -top-16 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[0_20px_35px_rgba(139,200,73,0.3)] ${
            isSelected ? 'scale-110 -translate-y-4 ring-4 ring-[#8BC849]' : ''
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover rounded-full bg-[#1B2819] transition-transform duration-500 group-hover:rotate-6"
          />
          <button
            type="button"
            onClick={(e) => onFloatToHero?.(item, e)}
            title="Float this dish into the Hero Bowl"
            className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1B2819] border border-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 hover:bg-[#8BC849] hover:text-[#1B2819]"
          >
            <Sparkles className="w-3 h-3" /> Float
          </button>
        </div>

        <h3 className="text-lg font-extrabold text-white mt-2 group-hover:text-[#8BC849] transition-colors">{item.name}</h3>

        <StarRating reviews={item.reviews} />

        <p className="text-xs text-[#929D91] leading-relaxed mt-2.5 mb-5 px-1 line-clamp-2">
          {item.description}
        </p>

        {/* Price Pill + Buy Now / Customize Pill Button */}
        <div className="mt-auto w-full flex items-center justify-between gap-2 pt-3 border-t border-white/10">
          <span className="px-3 py-1 rounded-full bg-[#202F1D] border border-white/15 text-xs font-bold text-white">
            ${Number(item.price).toFixed(2)}
          </span>

          <button
            onClick={() => onCustomize(item)}
            className="px-4 py-1.5 rounded-full bg-[#8BC849] hover:bg-[#A0D65B] text-[#1B2819] text-xs font-bold transition shadow-sm"
          >
            Buy Now
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'special') {
    return (
      <div className="bg-[#293728] rounded-[26px] p-6 pt-28 shadow-[0_10px_35px_rgba(0,0,0,0.35)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(139,200,73,0.15)] transition relative border border-white/12 hover:border-[#8BC849]/40 group hover:-translate-y-1">
        {/* Offset Top-Right Circular Dish Image */}
        <div
          onClick={(e) => onCustomize(item, e)}
          className={`w-40 h-40 rounded-full p-2.5 bg-[#202F1D] ring-2 ring-[#8BC849]/60 shadow-xl absolute -top-14 right-5 cursor-pointer transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-[0_22px_38px_rgba(139,200,73,0.3)] ${
            isSelected ? 'scale-110 -translate-y-4 ring-4 ring-[#8BC849]' : ''
          }`}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover rounded-full bg-[#1B2819] transition-transform duration-500 group-hover:rotate-6"
          />
          <button
            type="button"
            onClick={(e) => onFloatToHero?.(item, e)}
            title="Float this dish into the Hero Bowl"
            className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1B2819] border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 hover:bg-[#8BC849] hover:text-[#1B2819]"
          >
            <Sparkles className="w-3 h-3" /> Float to Hero
          </button>
        </div>

        <h3 className="text-xl font-extrabold text-white mt-2 group-hover:text-[#8BC849] transition-colors">{item.name}</h3>

        <StarRating reviews={item.reviews} className="flex items-center gap-1 mt-2" textSize="text-xs" />

        <p className="text-xs text-[#929D91] leading-relaxed mt-3 mb-6 line-clamp-2">
          {item.description}
        </p>

        {/* Price Pill + Buy Now / Customize Pill Button */}
        <div className="mt-auto w-full flex items-center justify-between gap-2 sm:gap-3 pt-3 border-t border-white/10">
          <span className="px-3 sm:px-4 py-1.5 rounded-full bg-[#202F1D] border border-white/15 text-xs font-bold text-white shrink-0">
            ${Number(item.price).toFixed(2)}
          </span>

          <button
            onClick={() => onCustomize(item)}
            className="px-3.5 sm:px-5 py-2 rounded-full bg-[#8BC849] hover:bg-[#A0D65B] text-[#1B2819] text-xs font-bold transition shadow-sm shrink-0"
          >
            Buy Now
          </button>
        </div>
      </div>
    );
  }

  // Regular Variant (Default)
  return (
    <div className="bg-[#293728] rounded-[26px] p-6 pt-28 shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(139,200,73,0.15)] transition-all duration-300 flex flex-col items-center text-center relative border border-white/12 hover:border-[#8BC849]/40 group hover:-translate-y-1">
      {/* Protruding Circular Dish Photo with Green Ring & Floating Elevation */}
      <div
        onClick={(e) => onCustomize(item, e)}
        className={`w-44 h-44 rounded-full p-2.5 bg-[#202F1D] ring-2 ring-[#8BC849]/60 shadow-xl absolute -top-20 left-1/2 -translate-x-1/2 cursor-pointer transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-[0_22px_38px_rgba(139,200,73,0.3)] ${
          isSelected ? 'scale-110 -translate-y-4 ring-4 ring-[#8BC849]' : ''
        }`}
      >
        <img
          src={item.image || FALLBACK_DISH_IMAGE}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_DISH_IMAGE;
          }}
          className="w-full h-full object-cover rounded-full bg-[#1B2819] transition-transform duration-500 group-hover:rotate-6"
        />
        <button
          type="button"
          onClick={(e) => onFloatToHero?.(item, e)}
          title="Float this dish into the Hero Bowl"
          className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#1B2819] border border-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 hover:bg-[#8BC849] hover:text-[#1B2819]"
        >
          <Sparkles className="w-3 h-3" /> Float to Hero
        </button>
      </div>

      <h3 className="text-xl font-extrabold text-white mt-2 group-hover:text-[#8BC849] transition-colors">{item.name}</h3>

      <StarRating
        reviews={item.reviews}
        className="flex items-center justify-center gap-1 mt-2"
        textSize="text-xs"
      />

      <p className="text-xs text-[#929D91] leading-relaxed mt-3 mb-6 px-2 line-clamp-2">
        {item.description}
      </p>

      {/* Price Pill + Buy Now / Customize Pill Button */}
      <div className="mt-auto w-full flex items-center justify-between gap-2 sm:gap-3 px-1 sm:px-2 pt-3 border-t border-white/10">
        <span className="px-3 sm:px-5 py-1.5 rounded-full bg-[#202F1D] border border-white/15 text-xs font-bold text-white shrink-0">
          ${Number(item.price).toFixed(2)}
        </span>

        <button
          onClick={() => onCustomize(item)}
          className="px-4 sm:px-6 py-2 rounded-full bg-[#8BC849] hover:bg-[#A0D65B] text-[#1B2819] text-xs font-bold transition shadow-sm shrink-0"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default DishCard;
