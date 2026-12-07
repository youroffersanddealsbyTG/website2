"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface VoucherCardProps {
  storeName: string;
  discountText: string;
  conditionText: string;
  promoCode: string;
  gradient?: string;
  gradientColors?: [string, string];
  onSelectStore?: () => void;
}

export default function VoucherCard({
  storeName,
  discountText,
  conditionText,
  promoCode,
  gradient,
  gradientColors = ["#880000", "#DC0101"],
}: VoucherCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const accentColor = gradientColors[1];

  return (
    <div
      onClick={handleCopy}
      style={{
        background: `linear-gradient(135deg, ${gradientColors[0]}, ${gradientColors[1]})`,
        boxShadow: `0 3px 10px ${gradientColors[1]}40`,
      }}
      className={`relative w-[270px] h-[112px] rounded-2xl text-white cursor-pointer select-none overflow-hidden active:scale-[0.98] transition-transform shrink-0 ${
        gradient || ""
      }`}
    >
      {/* Top & Bottom Circular Ticket Cutouts matching Flutter _VoucherCard (left: 175) */}
      <div className="absolute left-[175px] -top-2 w-4 h-4 rounded-full bg-[#F7F7F7] dark:bg-[#18181B] z-20 pointer-events-none" />
      <div className="absolute left-[175px] -bottom-2 w-4 h-4 rounded-full bg-[#F7F7F7] dark:bg-[#18181B] z-20 pointer-events-none" />

      <div className="flex items-center h-full px-3.5 py-3">
        {/* Left Column: Store + Discount + Details */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <div className="inline-block self-start max-w-full">
            <span className="inline-block bg-white/20 text-white text-[9.5px] font-bold px-1.5 py-0.5 rounded-[4px] truncate max-w-full">
              {storeName}
            </span>
          </div>

          <h4 className="text-white text-[15px] font-black leading-[1.15] mt-1 truncate">
            {discountText}
          </h4>

          <p className="text-white/85 text-[9px] font-medium mt-0.5 truncate">
            {conditionText}
          </p>
        </div>

        {/* Vertical Divider matching Flutter Container(width: 1, height: 60) */}
        <div className="w-[1px] h-[60px] bg-white/35 mx-2.5 shrink-0" />

        {/* Right Column: Promo Code Pill & COPY Pill Button */}
        <div className="w-[78px] shrink-0 flex flex-col items-center justify-center">
          <div
            style={{ color: accentColor }}
            className="w-full bg-white font-black text-[10.5px] tracking-[0.5px] py-1 px-1.5 rounded-[6px] text-center truncate shadow-2xs"
          >
            {promoCode}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`mt-1.5 px-2.5 py-0.5 rounded-full border text-[8.5px] font-black uppercase tracking-[0.5px] flex items-center justify-center gap-0.5 transition-all cursor-pointer ${
              copied
                ? "bg-emerald-500 border-emerald-300 text-white"
                : "bg-white/25 hover:bg-white/35 border-white/50 text-white"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-2.5 h-2.5 stroke-[3]" />
                <span>COPIED</span>
              </>
            ) : (
              <span>COPY</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
