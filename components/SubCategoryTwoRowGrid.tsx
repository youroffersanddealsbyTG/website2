"use client";

import React, { useState } from "react";
import { resolveSubcategoryImageUrl, SubCategoryItem } from "../lib/db";
import { Sparkles } from "lucide-react";

interface SubCategoryTwoRowGridProps {
  categoryTitle: string;
  subcategories: string[];
  subcategoriesData?: SubCategoryItem[];
  activeSubCategory: string;
  onSelectSubCategory: (subcategory: string) => void;
}

// Reliable emoji mapping matching native Flutter app screenshots
const getSubEmoji = (sub: string): string => {
  const lower = sub.toLowerCase().trim();
  if (lower === "all") return "🌟";
  if (lower.includes("cafe") || lower.includes("coffee") || lower.includes("tea")) return "☕";
  if (lower.includes("restaurant") || lower.includes("dine")) return "🍽️";
  if (lower.includes("fast food") || lower.includes("burger") || lower.includes("pizza")) return "🍔";
  if (lower.includes("sweet") || lower.includes("dessert") || lower.includes("cake") || lower.includes("bakery")) return "🍰";
  if (lower.includes("ice cream")) return "🍦";
  if (lower.includes("snack") || lower.includes("fries")) return "🍟";
  if (lower.includes("biryani") || lower.includes("rice")) return "🍚";
  if (lower.includes("vegetarian") || lower === "veg") return "🥗";
  if (lower.includes("non-veg") || lower.includes("non veg") || lower.includes("chicken") || lower.includes("meat")) return "🍗";
  if (lower.includes("street")) return "🌮";
  if (lower.includes("mandi")) return "🍛";
  // Accommodation
  if (lower.includes("hotel") || lower.includes("motel")) return "🏨";
  if (lower.includes("resort")) return "🏖️";
  if (lower.includes("apartment")) return "🏢";
  if (lower.includes("villa") || lower.includes("homestay") || lower.includes("lodge") || lower.includes("guesthouse")) return "🏡";
  // Rentals
  if (lower.includes("scooter") || lower.includes("electric")) return "🛵";
  if (lower.includes("bike") || lower.includes("gear")) return "🏍️";
  if (lower.includes("car")) return "🚗";
  // Spa & Salon
  if (lower.includes("hair")) return "💈";
  if (lower.includes("facial") || lower.includes("spa") || lower.includes("massage") || lower.includes("ayurved")) return "💆";
  if (lower.includes("makeup") || lower.includes("bridal")) return "💄";
  // Night Life
  if (lower.includes("pub") || lower.includes("bar") || lower.includes("club") || lower.includes("lounge")) return "🍸";
  if (lower.includes("dj") || lower.includes("music")) return "🎧";
  // Boating
  if (lower.includes("boat") || lower.includes("kayak") || lower.includes("cruise")) return "⛵";
  // Entertainment
  if (lower.includes("game") || lower.includes("gaming") || lower.includes("arcade")) return "🎮";
  if (lower.includes("theatre") || lower.includes("movie")) return "🎬";
  if (lower.includes("bowling")) return "🎳";
  // Mobile Repair
  if (lower.includes("screen") || lower.includes("mobile") || lower.includes("repair")) return "📱";
  return "✨";
};

export default function SubCategoryTwoRowGrid({
  categoryTitle,
  subcategories,
  subcategoriesData,
  activeSubCategory,
  onSelectSubCategory,
}: SubCategoryTwoRowGridProps) {
  if (!subcategories || subcategories.length === 0) return null;

  // Filter out any redundant 'All' from internal slice since we show 'All' first
  const cleanSubs = subcategories.filter((s) => s.toLowerCase().trim() !== "all");
  const allList = ["All", ...cleanSubs];
  const [failedIcons, setFailedIcons] = useState<Record<string, boolean>>({});

  // Split into 2 rows for desktop
  const total = allList.length;
  const row1Count = total <= 4 ? total : (total <= 8 ? 4 : Math.ceil(total / 2));
  const row1 = allList.slice(0, row1Count);
  const row2 = allList.slice(row1Count);

  const getSubIconUrl = (sub: string): string | null => {
    if (sub.toLowerCase() === "all") return null;
    if (subcategoriesData && subcategoriesData.length > 0) {
      const subNorm = sub.toLowerCase().replace(/[^a-z0-9]/g, "");
      const matched = subcategoriesData.find((item) => {
        const itemNorm = (item.title || item.id || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        return itemNorm === subNorm || itemNorm.includes(subNorm) || subNorm.includes(itemNorm);
      });
      if (matched && matched.imageUrl) {
        return matched.imageUrl;
      }
    }
    return resolveSubcategoryImageUrl(categoryTitle, sub);
  };

  const renderDesktopSubButton = (sub: string) => {
    const isSelected = activeSubCategory.toLowerCase() === sub.toLowerCase();
    const isAll = sub.toLowerCase() === "all";
    const emoji = getSubEmoji(sub);
    const iconUrl = getSubIconUrl(sub);
    const showImage = Boolean(iconUrl) && !failedIcons[sub];

    return (
      <button
        key={sub}
        onClick={() => onSelectSubCategory(sub)}
        className={`group flex items-center gap-3 px-4 py-2.5 rounded-2xl text-[13px] sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 border select-none ${
          isSelected
            ? "bg-gradient-to-r from-[#DC0101] to-[#970202] text-white border-[#DC0101] shadow-md shadow-red-500/20 scale-[1.02]"
            : "bg-zinc-50/80 text-zinc-800 border-zinc-200/90 hover:border-red-300 hover:bg-red-50/50 shadow-2xs hover:shadow-sm"
        }`}
      >
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
            isSelected
              ? "bg-white/20"
              : "bg-white border border-zinc-200/70 shadow-2xs"
          }`}
        >
          {isAll ? (
            <Sparkles className={`w-4 h-4 ${isSelected ? "text-white" : "text-[#DC0101]"}`} />
          ) : showImage && iconUrl ? (
            <img
              src={iconUrl}
              alt={sub}
              className="w-6 h-6 object-contain filter drop-shadow-xs"
              onError={() => {
                setFailedIcons((prev) => (prev[sub] ? prev : { ...prev, [sub]: true }));
              }}
            />
          ) : (
            <span className="text-lg leading-none">{emoji}</span>
          )}
        </div>
        <span className="leading-tight tracking-tight">{sub}</span>
      </button>
    );
  };

  return (
    <div className="w-full space-y-2.5">
      {/* ── MOBILE: Single-Row Horizontal Scrollable Pill Strip ── */}
      <div className="md:hidden w-full overflow-x-auto no-scrollbar py-1">
        <div className="flex items-center gap-2.5 px-1">
          {allList.map((sub) => {
            const isSelected = activeSubCategory.toLowerCase() === sub.toLowerCase();
            const emoji = getSubEmoji(sub);
            const iconUrl = getSubIconUrl(sub);
            const showImage = Boolean(iconUrl) && !failedIcons[sub];

            return (
              <button
                key={sub}
                onClick={() => onSelectSubCategory(sub)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 select-none shadow-xs ${
                  isSelected
                    ? "bg-[#DC0101] text-white shadow-red-500/30 scale-[1.02]"
                    : "bg-white text-zinc-800 border border-zinc-200/90 hover:border-red-400"
                }`}
              >
                {sub.toLowerCase() === "all" ? (
                  <Sparkles className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-[#DC0101]"}`} />
                ) : showImage && iconUrl ? (
                  <img
                    src={iconUrl}
                    alt=""
                    className="w-4 h-4 object-contain"
                    onError={() => {
                      setFailedIcons((prev) => (prev[sub] ? prev : { ...prev, [sub]: true }));
                    }}
                  />
                ) : (
                  <span className="text-base leading-none">{emoji}</span>
                )}
                <span>{sub}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── DESKTOP: 2-Row Rich Subcategory Grid ── */}
      <div className="hidden md:block bg-white border border-zinc-200/90 rounded-3xl p-5 sm:p-6 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#DC0101] animate-pulse" />
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wider text-zinc-900">
              Explore by Subcategory
            </h4>
          </div>
          <span className="text-xs font-bold text-zinc-500 bg-zinc-100 px-2.5 py-1 rounded-full">
            {cleanSubs.length} Subcategories
          </span>
        </div>

        <div className="overflow-x-auto no-scrollbar py-1 space-y-3">
          {/* Row 1 */}
          <div className="flex items-center gap-3">
            {row1.map(renderDesktopSubButton)}
          </div>

          {/* Row 2 (if more than 4 items) */}
          {row2.length > 0 && (
            <div className="flex items-center gap-3">
              {row2.map(renderDesktopSubButton)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
