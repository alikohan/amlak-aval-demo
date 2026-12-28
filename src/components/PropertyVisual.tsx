"use client";

import React from "react";

interface PropertyVisualProps {
  token: string;
  className?: string;
}

const VISUAL_MAP: Record<
  string,
  { bg: string; accent: string; label: string; pattern: "tower" | "villa" | "office" | "land" }
> = {
  "luxury-apt-1": { bg: "from-[#112847] via-[#1c3e6b] to-[#2c5282]", accent: "#d7b88b", label: "پنت‌هاوس و لوکس", pattern: "tower" },
  "luxury-apt-2": { bg: "from-[#0f223d] via-[#1e3a5f] to-[#314e73]", accent: "#e0c8a4", label: "نمای داخلی مدرن", pattern: "tower" },
  "luxury-apt-3": { bg: "from-[#1a2e4c] via-[#264166] to-[#3b5984]", accent: "#d7b88b", label: "لابی و مشاعات", pattern: "tower" },
  "modern-apt-1": { bg: "from-[#163257] via-[#234b7a] to-[#366494]", accent: "#d7b88b", label: "آپارتمان نوساز", pattern: "tower" },
  "modern-apt-2": { bg: "from-[#1e3a5f] via-[#2a5280] to-[#3e6b9c]", accent: "#ead9be", label: "پلان مهندسی", pattern: "tower" },
  "villa-1": { bg: "from-[#13322b] via-[#1c4b3f] to-[#276354]", accent: "#d7b88b", label: "ویلای مشجر قصرالدشت", pattern: "villa" },
  "villa-2": { bg: "from-[#193b33] via-[#235447] to-[#306e5d]", accent: "#e0c8a4", label: "استخر و حیاط", pattern: "villa" },
  "villa-3": { bg: "from-[#112847] via-[#1c443c] to-[#2d5e54]", accent: "#d7b88b", label: "روف‌گاردن", pattern: "villa" },
  "office-1": { bg: "from-[#1f2937] via-[#334155] to-[#475569]", accent: "#d7b88b", label: "واحد اداری مدرن", pattern: "office" },
  "office-2": { bg: "from-[#112847] via-[#28384d] to-[#3d4f66]", accent: "#d7b88b", label: "اتاق جلسات", pattern: "office" },
  "project-1": { bg: "from-[#0b1b30] via-[#163257] to-[#2b4d78]", accent: "#d7b88b", label: "پروژه برج‌باغ", pattern: "tower" },
  "project-2": { bg: "from-[#112847] via-[#1f3d63] to-[#335580]", accent: "#e0c8a4", label: "رندر معماری", pattern: "tower" },
  "owner-apt-1": { bg: "from-[#243b53] via-[#334e68] to-[#486581]", accent: "#d7b88b", label: "آگهی مستقیم مالک", pattern: "tower" },
  "owner-apt-2": { bg: "from-[#1d3557] via-[#2b4c7e] to-[#457b9d]", accent: "#ead9be", label: "نمای ساختمان", pattern: "tower" },
  "commercial-1": { bg: "from-[#3b1d2a] via-[#4a2434] to-[#112847]", accent: "#d7b88b", label: "ملک تجاری بر اصلی", pattern: "office" },
  "land-1": { bg: "from-[#1e352f] via-[#2f4f46] to-[#456b5f]", accent: "#d7b88b", label: "زمین و باغ سنددار", pattern: "land" },
};

export default function PropertyVisual({ token, className = "h-48 w-full" }: PropertyVisualProps) {
  const cfg = VISUAL_MAP[token] ?? VISUAL_MAP["luxury-apt-1"];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${cfg.bg} select-none ${className}`}
    >
      {/* Subtle Architectural Grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${token}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={cfg.accent} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${token})`} />
      </svg>

      {/* Architectural Silhouette */}
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 h-full w-full object-cover opacity-85"
        preserveAspectRatio="xMidYMid slice"
      >
        {cfg.pattern === "tower" && (
          <g>
            <rect x="40" y="55" width="65" height="125" fill="#0b1b30" fillOpacity="0.45" />
            <rect x="115" y="25" width="95" height="155" fill="#0b1b30" fillOpacity="0.6" stroke={cfg.accent} strokeOpacity="0.45" strokeWidth="1" />
            <rect x="220" y="70" width="60" height="110" fill="#0b1b30" fillOpacity="0.4" />
            {[42, 62, 82, 102, 122, 142].map((y) => (
              <g key={y}>
                <rect x="130" y={y} width="16" height="10" rx="1" fill={cfg.accent} fillOpacity="0.65" />
                <rect x="155" y={y} width="16" height="10" rx="1" fill={cfg.accent} fillOpacity="0.4" />
                <rect x="180" y={y} width="16" height="10" rx="1" fill={cfg.accent} fillOpacity="0.7" />
              </g>
            ))}
          </g>
        )}
        {cfg.pattern === "villa" && (
          <g>
            <polygon points="55,95 160,42 265,95" fill="#0b1b30" fillOpacity="0.55" stroke={cfg.accent} strokeOpacity="0.6" strokeWidth="1.2" />
            <rect x="75" y="95" width="170" height="85" fill="#0b1b30" fillOpacity="0.5" />
            <rect x="135" y="122" width="50" height="58" rx="3" fill={cfg.accent} fillOpacity="0.55" />
            <rect x="92" y="115" width="28" height="24" rx="2" fill={cfg.accent} fillOpacity="0.45" />
            <rect x="200" y="115" width="28" height="24" rx="2" fill={cfg.accent} fillOpacity="0.45" />
            <circle cx="44" cy="130" r="22" fill={cfg.accent} fillOpacity="0.2" />
            <circle cx="282" cy="126" r="26" fill={cfg.accent} fillOpacity="0.2" />
          </g>
        )}
        {cfg.pattern === "office" && (
          <g>
            <rect x="50" y="38" width="220" height="142" fill="#0b1b30" fillOpacity="0.5" stroke={cfg.accent} strokeOpacity="0.5" strokeWidth="1.2" />
            {[54, 78, 102, 126].map((y) => (
              <rect key={y} x="68" y={y} width="184" height="12" rx="1" fill={cfg.accent} fillOpacity="0.35" />
            ))}
          </g>
        )}
        {cfg.pattern === "land" && (
          <g>
            <path d="M0 135 Q 80 95 160 125 T 320 115 L 320 180 L 0 180 Z" fill="#0b1b30" fillOpacity="0.45" />
            <path d="M0 152 Q 110 120 210 148 T 320 140 L 320 180 L 0 180 Z" fill={cfg.accent} fillOpacity="0.22" />
            <circle cx="250" cy="48" r="18" fill={cfg.accent} fillOpacity="0.35" />
          </g>
        )}
      </svg>

      {/* Bottom Subtle Label */}
      <div className="absolute bottom-2.5 right-2.5 rounded-md bg-navy-900/70 px-2.5 py-1 text-[11px] font-medium text-gold-200 backdrop-blur-sm">
        {cfg.label}
      </div>
    </div>
  );
}
