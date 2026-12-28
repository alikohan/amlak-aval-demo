"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Map as MapIcon,
  LayoutGrid,
  BellRing,
  Sparkles,
  X,
  RotateCcw,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import {
  ALL_AMENITIES,
  CATEGORIES,
  CITIES,
  DealType,
  PropertyCategory,
  SHIRAZ_NEIGHBORHOODS,
  formatToman,
} from "@/data/mockData";
import PropertyCard from "@/components/PropertyCard";

const DEAL_TYPES: DealType[] = ["فروش", "رهن و اجاره", "رهن کامل", "پیش‌فروش"];

export default function ListingsPage() {
  const { listings, showPrices, showToast } = useDemo();
  const [searchQuery, setSearchQuery] = useState("");
  const [dealType, setDealType] = useState<string>("همه");
  const [category, setCategory] = useState<string>("همه");
  const [city, setCity] = useState<string>("شیراز");
  const [selectedHoods, setSelectedHoods] = useState<string[]>([]);
  const [minArea, setMinArea] = useState<string>("");
  const [maxPriceBillion, setMaxPriceBillion] = useState<string>("");
  const [bedrooms, setBedrooms] = useState<string>("همه");
  const [deedType, setDeedType] = useState<string>("همه");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc" | "area_desc">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [notifyModal, setNotifyModal] = useState(false);
  const [notifyPhone, setNotifyPhone] = useState("");
  const [notifySmsCap, setNotifySmsCap] = useState("3");
  const [selectedMapId, setSelectedMapId] = useState<string | null>(null);

  const toggleHood = (h: string) => {
    setSelectedHoods((prev) => (prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]));
  };

  const toggleAmenity = (a: string) => {
    setSelectedAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  };

  const resetFilters = () => {
    setSearchQuery("");
    setDealType("همه");
    setCategory("همه");
    setSelectedHoods([]);
    setMinArea("");
    setMaxPriceBillion("");
    setBedrooms("همه");
    setDeedType("همه");
    setSelectedAmenities([]);
  };

  const filtered = useMemo(() => {
    const publicOnly = listings.filter((l) => l.status !== "در انتظار تأیید");
    return publicOnly
      .filter((l) => {
        if (dealType !== "همه" && l.dealType !== dealType) return false;
        if (category !== "همه" && l.category !== (category as PropertyCategory)) return false;
        if (city && l.city !== city) return false;
        if (selectedHoods.length > 0 && !selectedHoods.includes(l.neighborhood)) return false;
        if (minArea && l.area < Number(minArea)) return false;
        if (maxPriceBillion && l.price > 0 && l.price > Number(maxPriceBillion) * 1_000_000_000)
          return false;
        if (bedrooms !== "همه" && l.bedrooms < Number(bedrooms)) return false;
        if (deedType !== "همه" && l.deedType !== deedType) return false;
        if (
          selectedAmenities.length > 0 &&
          !selectedAmenities.every((am) => l.amenities.includes(am))
        )
          return false;
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const hit =
            l.title.toLowerCase().includes(q) ||
            l.id.toLowerCase().includes(q) ||
            l.neighborhood.toLowerCase().includes(q);
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return (a.price || a.rahn || 0) - (b.price || b.rahn || 0);
        if (sortBy === "price_desc") return (b.price || b.rahn || 0) - (a.price || a.rahn || 0);
        if (sortBy === "area_desc") return b.area - a.area;
        return 0;
      });
  }, [
    listings,
    dealType,
    category,
    city,
    selectedHoods,
    minArea,
    maxPriceBillion,
    bedrooms,
    deedType,
    selectedAmenities,
    searchQuery,
    sortBy,
  ]);

  const mapFocusedListing = filtered.find((l) => l.id === selectedMapId) ?? filtered[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900">جستجو و نقشه املاک</h1>
          <p className="mt-1 text-xs text-slate-500">
            {filtered.length.toLocaleString("fa-IR")} فایل مطابق با فیلترهای شما یافت شد.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setNotifyModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gold-400 bg-gold-50 px-3.5 py-2 text-xs font-bold text-navy-900 hover:bg-gold-100"
          >
            <BellRing className="h-4 w-4 text-gold-700" />
            خبرم کن (آگهی مشابه)
          </button>

          <div className="flex rounded-xl border border-slate-200 bg-white p-1 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold ${
                viewMode === "grid" ? "bg-navy-800 text-gold-300" : "text-slate-600"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              لیست
            </button>
            <button
              type="button"
              onClick={() => setViewMode("map")}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold ${
                viewMode === "map" ? "bg-navy-800 text-gold-300" : "text-slate-600"
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              نقشه شیراز
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
        {/* Filter Sidebar */}
        <aside className="h-fit space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-1.5 font-bold text-navy-900">
              <SlidersHorizontal className="h-4 w-4 text-gold-600" />
              فیلترهای پیشرفته
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs text-crimson-700 hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              پاک کردن
            </button>
          </div>

          {/* Search by ID / Title */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              جستجو با شناسه یا عنوان
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="مثلاً AML-1405-1001 یا قدوسی"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-9 text-xs outline-none focus:border-navy-600 focus:bg-white"
              />
            </div>
          </div>

          {/* Deal Type */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">نوع معامله</label>
            <div className="grid grid-cols-2 gap-1.5">
              {["همه", ...DEAL_TYPES].map((dt) => (
                <button
                  key={dt}
                  type="button"
                  onClick={() => setDealType(dt)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    dealType === dt
                      ? "bg-navy-800 text-gold-300"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {dt}
                </button>
              ))}
            </div>
          </div>

          {/* Property Type */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">نوع ملک</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-navy-600"
            >
              <option value="همه">همه دسته‌بندی‌ها</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* City & Multi-Neighborhood */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">شهر</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-navy-600"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              انتخاب همزمان چند محله ({selectedHoods.length.toLocaleString("fa-IR")})
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SHIRAZ_NEIGHBORHOODS.map((h) => {
                const active = selectedHoods.includes(h);
                return (
                  <button
                    key={h}
                    type="button"
                    onClick={() => toggleHood(h)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-gold-400 font-bold text-navy-900"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {h}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area & Price */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">حداقل متراژ</label>
              <input
                type="number"
                value={minArea}
                onChange={(e) => setMinArea(e.target.value)}
                placeholder="مثلاً ۱۲۰"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">
                سقف قیمت (میلیارد)
              </label>
              <input
                type="number"
                value={maxPriceBillion}
                onChange={(e) => setMaxPriceBillion(e.target.value)}
                placeholder="مثلاً ۲۰"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs outline-none"
              />
            </div>
          </div>

          {/* Bedrooms & Deed */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">حداقل خواب</label>
              <select
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs"
              >
                <option value="همه">همه</option>
                <option value="1">۱+ خواب</option>
                <option value="2">۲+ خواب</option>
                <option value="3">۳+ خواب</option>
                <option value="4">۴+ خواب</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-700">نوع سند</label>
              <select
                value={deedType}
                onChange={(e) => setDeedType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs"
              >
                <option value="همه">همه</option>
                <option value="تک‌برگ">تک‌برگ</option>
                <option value="در دست اقدام">در دست اقدام</option>
                <option value="قولنامه‌ای">قولنامه‌ای</option>
              </select>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">امکانات</label>
            <div className="flex flex-wrap gap-1.5">
              {ALL_AMENITIES.slice(0, 6).map((am) => {
                const active = selectedAmenities.includes(am);
                return (
                  <button
                    key={am}
                    type="button"
                    onClick={() => toggleAmenity(am)}
                    className={`rounded-lg border px-2 py-1 text-[11px] transition ${
                      active
                        ? "border-navy-800 bg-navy-800 text-gold-300"
                        : "border-slate-200 bg-white text-slate-600 hover:border-navy-300"
                    }`}
                  >
                    {am}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <div className="space-y-4">
          {/* Sort & AI Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Sparkles className="h-4 w-4 text-gold-600" />
              <span>مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-navy-900"
              >
                <option value="newest">جدیدترین تأیید</option>
                <option value="price_asc">ارزان‌ترین</option>
                <option value="price_desc">گران‌ترین</option>
                <option value="area_desc">بیشترین متراژ</option>
              </select>
            </div>
            <div className="text-[11px] text-slate-400">
              موقعیت املاک روی نقشه به‌صورت تقریبی نمایش داده می‌شود.
            </div>
          </div>

          {viewMode === "grid" ? (
            filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-sm font-bold text-navy-900">
                  فایلی با این مشخصات یافت نشد.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  می‌توانید فیلترها را تغییر دهید یا گزینه «خبرم کن» را فعال کنید.
                </p>
                <button
                  type="button"
                  onClick={() => setNotifyModal(true)}
                  className="mt-4 rounded-xl bg-navy-800 px-5 py-2 text-xs font-bold text-gold-300"
                >
                  فعال‌سازی خبرم کن
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {filtered.map((item) => (
                  <PropertyCard key={item.id} listing={item} />
                ))}
              </div>
            )
          ) : (
            /* Interactive Shiraz Map View */
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="relative h-[440px] w-full bg-gradient-to-br from-slate-100 via-navy-50 to-gold-50">
                {/* Decorative Map Roads */}
                <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 800 500">
                  <path d="M 40 120 Q 260 150 480 110 T 760 180" stroke="#94a3b8" strokeWidth="6" fill="none" />
                  <path d="M 100 320 Q 340 240 580 310 T 770 280" stroke="#94a3b8" strokeWidth="5" fill="none" />
                  <path d="M 280 20 Q 320 220 290 480" stroke="#cbd5e1" strokeWidth="4" fill="none" />
                  <path d="M 520 40 Q 490 250 560 470" stroke="#cbd5e1" strokeWidth="4" fill="none" />
                  <text x="275" y="195" fill="#475569" fontSize="13" fontWeight="bold">قدوسی غربی</text>
                  <text x="145" y="135" fill="#475569" fontSize="13" fontWeight="bold">معالی‌آباد</text>
                  <text x="365" y="155" fill="#475569" fontSize="13" fontWeight="bold">قصرالدشت</text>
                  <text x="440" y="290" fill="#475569" fontSize="13" fontWeight="bold">ستارخان</text>
                  <text x="485" y="340" fill="#475569" fontSize="13" fontWeight="bold">عفیف‌آباد</text>
                  <text x="200" y="310" fill="#475569" fontSize="13" fontWeight="bold">فرهنگ‌شهر</text>
                </svg>

                <div className="absolute right-3 top-3 rounded-lg bg-navy-900/85 px-3 py-1.5 text-[11px] font-semibold text-gold-300 backdrop-blur-sm">
                  نقشه داخلی شیراز (نشان / OSM) — موقعیت تقریبی فایل‌ها
                </div>

                {filtered.map((item) => {
                  const isSelected = mapFocusedListing?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedMapId(item.id)}
                      style={{ left: `${item.mapPos.x}%`, top: `${item.mapPos.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-3 py-1 text-[11px] font-extrabold shadow-lg transition ${
                        isSelected
                          ? "z-20 scale-110 border-navy-900 bg-gold-400 text-navy-900"
                          : "z-10 border-white bg-navy-800 text-white hover:scale-105"
                      }`}
                    >
                      {showPrices
                        ? item.price > 0
                          ? `${(item.price / 1_000_000_000).toFixed(1)} م`
                          : "اجاره"
                        : item.neighborhood}
                    </button>
                  );
                })}
              </div>

              {mapFocusedListing && (
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 p-4">
                  <div>
                    <div className="text-xs font-mono text-slate-500">{mapFocusedListing.id}</div>
                    <div className="text-sm font-extrabold text-navy-900">
                      {mapFocusedListing.title}
                    </div>
                    <div className="mt-1 text-xs text-slate-600">
                      {mapFocusedListing.area} متر · {mapFocusedListing.neighborhood} ·{" "}
                      {showPrices
                        ? mapFocusedListing.price > 0
                          ? formatToman(mapFocusedListing.price)
                          : `رهن ${formatToman(mapFocusedListing.rahn || 0)}`
                        : "قیمت: تماس بگیرید"}
                    </div>
                  </div>
                  <Link
                    href={`/listings/${mapFocusedListing.id}`}
                    className="rounded-xl bg-navy-800 px-4 py-2 text-xs font-bold text-gold-300 hover:bg-navy-700"
                  >
                    مشاهده جزئیات ملک
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Notify Me ("خبرم کن") Modal */}
      {notifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-navy-900">
                <BellRing className="h-5 w-5 text-gold-600" />
                سرویس «خبرم کن» برای آگهی مشابه
              </h3>
              <button type="button" onClick={() => setNotifyModal(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-600">
              به‌محض ثبت و تأیید فایل مشابه با فیلترهای فعلی شما، پیامک اطلاع‌رسانی ارسال می‌شود. امکان لغو در هر زمان فعال است.
            </p>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">شماره موبایل</label>
                <input
                  type="tel"
                  value={notifyPhone}
                  onChange={(e) => setNotifyPhone(e.target.value)}
                  placeholder="0917xxxxxxx"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  سقف پیامک در هفته
                </label>
                <select
                  value={notifySmsCap}
                  onChange={(e) => setNotifySmsCap(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                >
                  <option value="2">حداکثر ۲ پیامک در هفته</option>
                  <option value="3">حداکثر ۳ پیامک در هفته</option>
                  <option value="5">حداکثر ۵ پیامک در هفته</option>
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNotifyModal(false);
                  showToast("سرویس «خبرم کن» با سقف پیامک انتخابی شما فعال شد (امکان لغو با ارسال عدد ۰).");
                }}
                className="w-full rounded-xl bg-navy-800 py-2.5 text-sm font-bold text-gold-300 hover:bg-navy-700"
              >
                ثبت و فعال‌سازی اطلاع‌رسانی
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
