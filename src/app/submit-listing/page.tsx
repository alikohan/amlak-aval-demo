"use client";

import React, { useState } from "react";
import { Upload, ShieldCheck, CheckCircle2, FileText } from "lucide-react";
import { CATEGORIES, CITIES, DealType, PropertyCategory, SHIRAZ_NEIGHBORHOODS } from "@/data/mockData";
import { useDemo } from "@/context/DemoContext";

export default function SubmitListingPage() {
  const { setListings, showToast } = useDemo();
  const [ownerName, setOwnerName] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");
  const [city, setCity] = useState("شیراز");
  const [neighborhood, setNeighborhood] = useState("قدوسی غربی");
  const [dealType, setDealType] = useState<DealType>("فروش");
  const [category, setCategory] = useState<PropertyCategory>("آپارتمان");
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("130");
  const [priceBillion, setPriceBillion] = useState("10.5");
  const [bedrooms, setBedrooms] = useState("2");
  const [description, setDescription] = useState("");
  const [verified, setVerified] = useState(false);
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!verified || !acceptedRules) {
      showToast("لطفاً احراز هویت و پذیرش قوانین را تکمیل کنید.");
      return;
    }
    const newId = `AML-1405-${Math.floor(1010 + Math.random() * 890)}`;
    setListings((prev) => [
      {
        id: newId,
        title: title || `${category} ${area} متری در ${neighborhood}`,
        dealType,
        category,
        city,
        neighborhood,
        addressApprox: `${city}، محدوده ${neighborhood}`,
        price: Number(priceBillion) * 1_000_000_000,
        area: Number(area),
        bedrooms: Number(bedrooms),
        floor: 2,
        totalFloors: 4,
        buildYear: 1402,
        deedType: "تک‌برگ",
        amenities: ["آسانسور", "پارکینگ مسقف"],
        source: "مالک",
        ownerName: ownerName || "مالک احراز هویت‌شده",
        ownerVerified: true,
        status: "در انتظار تأیید",
        lastVerifiedAt: "۱۴۰۵/۰۹/۲۷",
        expiresAt: "۱۴۰۵/۱۰/۲۷",
        hasVideo: false,
        images: ["owner-apt-1"],
        mapPos: { x: 45, y: 45 },
        description: description || "آگهی ثبت‌شده توسط مالک از سراسر کشور.",
        priceHistory: [
          { date: "۱۴۰۵/۰۹/۲۷", price: Number(priceBillion) * 1_000_000_000, note: "ثبت توسط مالک" },
        ],
        aiFlags: ["بررسی هوشمند: محتوا و قیمت در محدوده طبیعی است."],
      },
      ...prev,
    ]);
    setSubmittedId(newId);
    showToast("آگهی شما با موفقیت ثبت شد و به صف تأیید ادمین ارسال گردید.");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3.5 py-1 text-xs font-bold text-navy-900">
          <FileText className="h-3.5 w-3.5 text-gold-700" />
          ثبت آگهی مالک از سراسر کشور
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-navy-900">ثبت و مدیریت آگهی ملک</h1>
        <p className="mt-1 text-xs text-slate-600">
          تمامی آگهی‌ها پیش از انتشار توسط ادمین املاک اول بررسی و تأیید می‌شوند. در آگهی مالک، تماس متقاضیان مستقیماً با خود مالک خواهد بود.
        </p>
      </div>

      {submittedId ? (
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h2 className="mt-4 text-xl font-extrabold text-navy-900">آگهی شما در صف تأیید ثبت شد</h2>
          <p className="mt-2 text-sm text-slate-600">
            شناسه یکتای فایل شما: <span className="font-mono font-bold text-navy-900">{submittedId}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            می‌توانید همین حالا از نوار بالای صفحه به «پنل ادمین» بروید و این آگهی را تأیید یا رد کنید.
          </p>
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="mt-6 rounded-xl bg-navy-800 px-6 py-2.5 text-xs font-bold text-gold-300"
          >
            ثبت آگهی جدید
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          {/* Owner Identity Verification */}
          <div className="rounded-2xl border border-navy-100 bg-navy-50/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-navy-800" />
                <div>
                  <div className="text-xs font-extrabold text-navy-900">احراز هویت مالک</div>
                  <div className="text-[11px] text-slate-600">
                    جهت دریافت نشان «احراز هویت‌شده» و رعایت الزامات قانونی
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setVerified(true);
                  showToast("احراز هویت پیامکی مالک با موفقیت انجام شد.");
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  verified
                    ? "bg-emerald-600 text-white"
                    : "bg-navy-800 text-gold-300 hover:bg-navy-700"
                }`}
              >
                {verified ? "احراز هویت انجام شد ✓" : "تأیید هویت با کد پیامکی"}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">نام و نام خانوادگی مالک</label>
              <input
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="مثلاً مهندس نادری"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">شماره موبایل مالک</label>
              <input
                required
                type="tel"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
                placeholder="0917xxxxxxx"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">نوع معامله</label>
              <select
                value={dealType}
                onChange={(e) => setDealType(e.target.value as DealType)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                <option value="فروش">فروش</option>
                <option value="رهن و اجاره">رهن و اجاره</option>
                <option value="رهن کامل">رهن کامل</option>
                <option value="پیش‌فروش">پیش‌فروش</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">دسته‌بندی ملک</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">شهر</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">محله</label>
              <select
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                {SHIRAZ_NEIGHBORHOODS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">عنوان آگهی</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً آپارتمان ۱۳۰ متری ۲ خوابه جنوبی — قدوسی غربی"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">متراژ (متر)</label>
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">قیمت (میلیارد تومان)</label>
              <input
                type="number"
                step="0.1"
                value={priceBillion}
                onChange={(e) => setPriceBillion(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">تعداد خواب</label>
              <input
                type="number"
                value={bedrooms}
                onChange={(e) => setBedrooms(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">توضیحات تکمیلی</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="از درج شماره تماس در متن خودداری کنید (هوش مصنوعی متن را بررسی می‌کند)..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>

          {/* Media Upload Placeholder */}
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center">
            <Upload className="h-7 w-7 text-navy-700" />
            <div className="mt-2 text-xs font-bold text-navy-900">بارگذاری عکس و ویدئوی ملک</div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              پشتیبانی از JPG، PNG و MP4 — بهینه‌سازی خودکار روی سرور داخلی
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={acceptedRules}
              onChange={(e) => setAcceptedRules(e.target.checked)}
              className="h-4 w-4 rounded accent-navy-800"
            />
            قوانین انتشار آگهی ملک در سامانه املاک اول و ضوابط قانونی را می‌پذیرم.
          </label>

          <button
            type="submit"
            className="w-full rounded-2xl bg-navy-800 py-3.5 text-sm font-extrabold text-gold-300 shadow-md transition hover:bg-navy-700"
          >
            ارسال آگهی برای بررسی و تأیید ادمین
          </button>
        </form>
      )}
    </div>
  );
}
