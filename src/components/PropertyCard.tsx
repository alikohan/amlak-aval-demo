"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Maximize2,
  BedDouble,
  Building2,
  Bookmark,
  Share2,
  Video,
  BadgeCheck,
  ShieldCheck,
} from "lucide-react";
import { PropertyListing, formatToman, formatPricePerMeter } from "@/data/mockData";
import { useDemo } from "@/context/DemoContext";
import PropertyVisual from "./PropertyVisual";

export default function PropertyCard({ listing }: { listing: PropertyListing }) {
  const { showPrices, savedIds, toggleSaved, showToast } = useDemo();
  const isSaved = savedIds.includes(listing.id);
  const isClosed = listing.status === "فروخته‌شده" || listing.status === "اجاره‌رفته";

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    showToast(`لینک آگهی ${listing.id} در حافظه کپی شد.`);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/70 hover:shadow-lg">
      {/* Visual Header */}
      <Link href={`/listings/${listing.id}`} className="relative block">
        <PropertyVisual token={listing.images[0]} className="h-48 w-full" />

        {/* Top Right Badges */}
        <div className="absolute right-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-navy-800/90 px-2.5 py-1 text-xs font-semibold text-gold-300 backdrop-blur-sm">
            {listing.dealType}
          </span>
          <span className="rounded-lg bg-white/90 px-2.5 py-1 text-xs font-medium text-navy-800 backdrop-blur-sm">
            {listing.category}
          </span>
          {listing.hasVideo && (
            <span className="flex items-center gap-1 rounded-lg bg-black/65 px-2 py-1 text-[11px] text-white backdrop-blur-sm">
              <Video className="h-3 w-3 text-gold-300" />
              ویدئو
            </span>
          )}
        </div>

        {/* Top Left Actions */}
        <div className="absolute left-3 top-3 flex gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSaved(listing.id);
            }}
            aria-label="ذخیره آگهی"
            className={`rounded-lg p-1.5 backdrop-blur-sm transition ${
              isSaved
                ? "bg-gold-400 text-navy-900"
                : "bg-navy-900/60 text-white hover:bg-navy-900/85"
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label="اشتراک‌گذاری"
            className="rounded-lg bg-navy-900/60 p-1.5 text-white backdrop-blur-sm transition hover:bg-navy-900/85"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {/* Sold / Rented Stamp */}
        {isClosed && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy-900/50 backdrop-blur-[1px]">
            <div className="-rotate-12 rounded-xl border-2 border-white/80 bg-crimson-700 px-5 py-2 text-base font-extrabold tracking-wide text-white shadow-xl">
              {listing.status === "فروخته‌شده" ? "فروخته شد" : "اجاره رفت"}
            </div>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-mono font-semibold text-navy-700">{listing.id}</span>
          <span>آخرین تأیید: {listing.lastVerifiedAt}</span>
        </div>

        <Link
          href={`/listings/${listing.id}`}
          className="mb-2 line-clamp-2 text-[15px] font-bold text-navy-900 transition group-hover:text-navy-600"
        >
          {listing.title}
        </Link>

        <div className="mb-3 flex items-center gap-1.5 text-xs text-slate-600">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" />
          <span>
            {listing.city}، {listing.neighborhood}
          </span>
        </div>

        {/* Key Specs */}
        <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-xs text-slate-700">
          <div className="flex flex-col items-center gap-0.5">
            <Maximize2 className="h-3.5 w-3.5 text-navy-600" />
            <span className="font-semibold">{listing.area.toLocaleString("fa-IR")} متر</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 border-x border-slate-200">
            <BedDouble className="h-3.5 w-3.5 text-navy-600" />
            <span className="font-semibold">
              {listing.bedrooms > 0 ? `${listing.bedrooms.toLocaleString("fa-IR")} خواب` : "—"}
            </span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <Building2 className="h-3.5 w-3.5 text-navy-600" />
            <span className="font-semibold">
              {listing.floor > 0 ? `طبقه ${listing.floor.toLocaleString("fa-IR")}` : "همکف / مستقل"}
            </span>
          </div>
        </div>

        {/* Price Section */}
        <div className="mt-auto border-t border-slate-100 pt-3">
          {showPrices ? (
            listing.dealType === "رهن و اجاره" || listing.dealType === "رهن کامل" ? (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-extrabold text-navy-800">
                    رهن: {formatToman(listing.rahn || 0)}
                  </div>
                  {listing.rent ? (
                    <div className="text-xs text-slate-600">
                      اجاره: {formatToman(listing.rent)}
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-base font-extrabold text-navy-800">
                  {formatToman(listing.price)}
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {formatPricePerMeter(listing.price, listing.area)}
                </div>
              </div>
            )
          ) : (
            <div className="flex items-center justify-between text-sm font-bold text-gold-700">
              <span>قیمت: تماس بگیرید</span>
              <span className="text-[11px] font-normal text-slate-400">(مخفی توسط ادمین)</span>
            </div>
          )}

          {/* Source & Verification */}
          <div className="mt-2.5 flex items-center justify-between text-[11px]">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ${
                listing.source === "مالک"
                  ? "bg-amber-50 text-amber-800"
                  : "bg-navy-50 text-navy-800"
              }`}
            >
              <ShieldCheck className="h-3 w-3" />
              {listing.source === "مالک" ? "مالک" : "کارشناس املاک اول"}
            </span>
            {listing.ownerVerified && (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <BadgeCheck className="h-3.5 w-3.5" />
                احراز هویت‌شده
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
