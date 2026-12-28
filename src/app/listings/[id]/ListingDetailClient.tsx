"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  PhoneIncoming,
  Bookmark,
  Share2,
  BadgeCheck,
  ShieldCheck,
  Calendar,
  TrendingDown,
  Video,
  CheckCircle2,
  X,
  ArrowRight,
  Clock,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { formatPricePerMeter, formatToman } from "@/data/mockData";
import PropertyVisual from "@/components/PropertyVisual";
import PropertyCard from "@/components/PropertyCard";

export default function ListingDetailClient({ id }: { id: string }) {
  const { listings, consultants, showPrices, savedIds, toggleSaved, setLeads, showToast } = useDemo();

  const listing = listings.find((l) => l.id === id) ?? listings[0];
  const consultant = consultants.find((c) => c.id === listing.consultantId);
  const isClosed = listing.status === "فروخته‌شده" || listing.status === "اجاره‌رفته";
  const isSaved = savedIds.includes(listing.id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [otpStep, setOtpStep] = useState<"phone" | "otp" | "revealed">("phone");
  const [callerPhone, setCallerPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");

  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [cbName, setCbName] = useState("");
  const [cbPhone, setCbPhone] = useState("");

  const similarListings = listings
    .filter((l) => l.id !== listing.id && l.status === "منتشرشده")
    .slice(0, 3);

  const revealedNumber =
    listing.source === "مالک" ? "0917-445-2190 (شماره مستقیم مالک)" : consultant?.phone || "071-3630-1000";

  const handleConfirmOtp = () => {
    setOtpStep("revealed");
    setLeads((prev) => [
      {
        id: `LD-${Math.floor(500 + Math.random() * 400)}`,
        name: "متقاضی تماس سایت",
        phone: callerPhone || "0917-000-0000",
        source: "تماس سایت",
        status: "فعال",
        budget: formatToman(listing.price || listing.rahn || 0),
        goal: `نمایش شماره برای آگهی ${listing.id}`,
        assignedConsultantId: listing.consultantId,
        createdAt: "۱۴۰۵/۰۹/۲۷ - هم‌اکنون",
        listingId: listing.id,
      },
      ...prev,
    ]);
    showToast("شماره تماس نمایش داده شد و درخواست در سیستم CRM ثبت گردید.");
  };

  const handleSubmitCallback = (e: React.FormEvent) => {
    e.preventDefault();
    setLeads((prev) => [
      {
        id: `LD-${Math.floor(500 + Math.random() * 400)}`,
        name: cbName || "کاربر سایت",
        phone: cbPhone || "0917-123-4567",
        source: "درخواست تماس",
        status: "فعال",
        budget: formatToman(listing.price || listing.rahn || 0),
        goal: `درخواست تماس برای آگهی ${listing.id}`,
        assignedConsultantId: listing.consultantId,
        createdAt: "۱۴۰۵/۰۹/۲۷ - هم‌اکنون",
        listingId: listing.id,
      },
      ...prev,
    ]);
    setCallbackModalOpen(false);
    setCbName("");
    setCbPhone("");
    showToast("درخواست تماس شما ثبت شد؛ آگهی‌دهنده به‌زودی با شما تماس می‌گیرد.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-5 flex items-center justify-between text-xs text-slate-500">
        <Link href="/listings" className="inline-flex items-center gap-1 font-bold text-navy-800 hover:text-gold-600">
          <ArrowRight className="h-4 w-4" />
          بازگشت به لیست املاک
        </Link>
        <span className="font-mono font-bold text-navy-700">شناسه یکتا: {listing.id}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="relative">
              <PropertyVisual
                token={listing.images[activeImageIdx] ?? listing.images[0]}
                className="h-72 w-full sm:h-96"
              />
              {listing.hasVideo && (
                <button
                  type="button"
                  onClick={() => showToast("پخش ویدئوی معرفی ملک (میزبانی داخلی MinIO)")}
                  className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-xl bg-navy-900/80 px-3.5 py-2 text-xs font-bold text-gold-300 backdrop-blur-sm hover:bg-navy-900"
                >
                  <Video className="h-4 w-4" />
                  مشاهده ویدئو ملک
                </button>
              )}
              {isClosed && (
                <div className="absolute inset-0 flex items-center justify-center bg-navy-900/55">
                  <div className="-rotate-12 rounded-2xl border-2 border-white bg-crimson-700 px-8 py-3 text-2xl font-extrabold text-white shadow-2xl">
                    {listing.status === "فروخته‌شده" ? "فروخته شد" : "اجاره رفت"}
                  </div>
                </div>
              )}
            </div>

            {listing.images.length > 1 && (
              <div className="flex gap-2 p-3">
                {listing.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(i)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      activeImageIdx === i ? "border-gold-500" : "border-transparent opacity-70"
                    }`}
                  >
                    <PropertyVisual token={img} className="h-16 w-24" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-lg bg-navy-800 px-3 py-1 font-bold text-gold-300">
                {listing.dealType}
              </span>
              <span className="rounded-lg bg-slate-100 px-3 py-1 font-bold text-navy-800">
                {listing.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                <Calendar className="h-3.5 w-3.5" />
                آخرین تأیید: {listing.lastVerifiedAt}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600">
                <Clock className="h-3.5 w-3.5" />
                انقضا و تأیید مجدد: {listing.expiresAt}
              </span>
            </div>

            <h1 className="text-xl font-extrabold text-navy-900 md:text-2xl">{listing.title}</h1>
            <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-gold-600" />
              {listing.city} — {listing.addressApprox}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {[
                { label: "متراژ", val: `${listing.area} متر` },
                { label: "تعداد خواب", val: listing.bedrooms > 0 ? `${listing.bedrooms} خواب` : "—" },
                { label: "طبقه", val: listing.floor > 0 ? `${listing.floor} از ${listing.totalFloors}` : "همکف" },
                { label: "سال ساخت", val: String(listing.buildYear) },
                { label: "نوع سند", val: listing.deedType },
                { label: "منبع فایل", val: listing.source },
              ].map((s) => (
                <div key={s.label} className="rounded-xl bg-slate-50 p-3 text-center">
                  <div className="text-[11px] text-slate-500">{s.label}</div>
                  <div className="mt-1 text-sm font-extrabold text-navy-900">{s.val}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="mb-2 text-base font-extrabold text-navy-900">توضیحات ملک</h2>
              <p className="text-sm leading-7 text-slate-700">{listing.description}</p>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="mb-3 text-base font-extrabold text-navy-900">امکانات و ویژگی‌ها</h2>
              <div className="flex flex-wrap gap-2">
                {listing.amenities.map((am) => (
                  <span
                    key={am}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-50 px-3 py-1.5 text-xs font-semibold text-navy-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold-600" />
                    {am}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold text-navy-900">
                <TrendingDown className="h-5 w-5 text-gold-600" />
                سابقه تغییر قیمت
              </h2>
              <div className="space-y-2.5">
                {listing.priceHistory.map((ph, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-navy-800">{ph.date}</span>
                      <span className="text-slate-600">{ph.note}</span>
                    </div>
                    <span className="font-extrabold text-navy-900">
                      {showPrices ? formatToman(ph.price) : "مخفی توسط ادمین"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="mb-3 text-base font-extrabold text-navy-900">موقعیت تقریبی روی نقشه</h2>
              <div className="relative h-52 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 to-navy-50">
                <div
                  style={{ left: `${listing.mapPos.x}%`, top: `${listing.mapPos.y}%` }}
                  className="absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-navy-800/40 bg-gold-400/30"
                >
                  <div className="h-3.5 w-3.5 rounded-full bg-navy-800 ring-4 ring-white" />
                </div>
                <div className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-3 py-1 text-[11px] font-semibold text-navy-800 shadow-sm">
                  {listing.addressApprox}
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md lg:sticky lg:top-28">
            {showPrices ? (
              listing.dealType === "رهن و اجاره" || listing.dealType === "رهن کامل" ? (
                <div className="space-y-1 border-b border-slate-100 pb-4">
                  <div className="text-xs text-slate-500">ودیعه (رهن)</div>
                  <div className="text-2xl font-extrabold text-navy-900">
                    {formatToman(listing.rahn || 0)}
                  </div>
                  {listing.rent ? (
                    <div className="text-sm font-bold text-gold-700">
                      اجاره ماهانه: {formatToman(listing.rent)}
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-1 border-b border-slate-100 pb-4">
                  <div className="text-xs text-slate-500">قیمت کل</div>
                  <div className="text-2xl font-extrabold text-navy-900">
                    {formatToman(listing.price)}
                  </div>
                  <div className="text-xs font-semibold text-slate-500">
                    قیمت هر متر: {formatPricePerMeter(listing.price, listing.area)}
                  </div>
                </div>
              )
            ) : (
              <div className="border-b border-slate-100 pb-4 text-center">
                <div className="text-lg font-extrabold text-gold-700">قیمت: تماس بگیرید</div>
                <div className="text-[11px] text-slate-400">نمایش قیمت توسط ادمین خاموش شده است</div>
              </div>
            )}

            <div className="my-4 flex items-center gap-3 rounded-2xl bg-slate-50 p-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-sm font-extrabold text-gold-300">
                {listing.source === "مالک" ? "مالک" : consultant?.initials || "او"}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold text-navy-900">
                  {listing.source === "مالک"
                    ? listing.ownerName || "مالک ملک"
                    : consultant?.name || "دفتر املاک اول"}
                  {listing.ownerVerified && <BadgeCheck className="h-4 w-4 text-emerald-600" />}
                </div>
                <div className="mt-0.5 flex flex-wrap gap-1 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded bg-navy-100 px-1.5 py-0.5 font-semibold text-navy-800">
                    <ShieldCheck className="h-3 w-3" />
                    {listing.source === "مالک" ? "مالک" : "کارشناس املاک اول"}
                  </span>
                  {listing.ownerVerified && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-semibold text-emerald-800">
                      احراز هویت‌شده
                    </span>
                  )}
                </div>
              </div>
            </div>

            {isClosed ? (
              <div className="rounded-2xl border border-crimson-100 bg-crimson-50 p-4 text-center text-xs font-bold text-crimson-700">
                این فایل {listing.status} است و دکمه‌های تماس آن غیرفعال شده‌اند.
              </div>
            ) : (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setOtpStep("phone");
                    setCallModalOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy-800 py-3 text-sm font-bold text-gold-300 shadow-sm transition hover:bg-navy-700"
                >
                  <Phone className="h-4 w-4" />
                  تماس (نمایش شماره پس از کد پیامکی)
                </button>
                <button
                  type="button"
                  onClick={() => setCallbackModalOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-navy-800 bg-white py-3 text-sm font-bold text-navy-800 transition hover:bg-navy-50"
                >
                  <PhoneIncoming className="h-4 w-4" />
                  درخواست تماس با من
                </button>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 text-xs">
              <button
                type="button"
                onClick={() => toggleSaved(listing.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 font-bold ${
                  isSaved ? "bg-gold-400 text-navy-900" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <Bookmark className="h-4 w-4" />
                {isSaved ? "ذخیره شد" : "ذخیره"}
              </button>
              <button
                type="button"
                onClick={() => showToast(`لینک آگهی ${listing.id} کپی شد.`)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 font-bold text-slate-700 hover:bg-slate-200"
              >
                <Share2 className="h-4 w-4" />
                اشتراک‌گذاری
              </button>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="mb-5 text-xl font-extrabold text-navy-900">پیشنهاد هوشمند املاک مشابه</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similarListings.map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      </section>

      {callModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-navy-900">
                نمایش شماره تماس {listing.source === "مالک" ? "مالک" : "کارشناس"}
              </h3>
              <button type="button" onClick={() => setCallModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>

            {otpStep === "phone" && (
              <div className="space-y-3">
                <p className="text-xs text-slate-600">
                  برای نمایش شماره تماس و ثبت پیگیری در سیستم CRM، شماره موبایل خود را وارد کنید:
                </p>
                <input
                  type="tel"
                  value={callerPhone}
                  onChange={(e) => setCallerPhone(e.target.value)}
                  placeholder="0917xxxxxxx"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setOtpStep("otp")}
                  className="w-full rounded-xl bg-navy-800 py-2.5 text-sm font-bold text-gold-300"
                >
                  ارسال کد پیامکی
                </button>
              </div>
            )}

            {otpStep === "otp" && (
              <div className="space-y-3">
                <p className="text-xs text-slate-600">
                  کد پیامکی ارسال‌شده را وارد کنید (در دمو هر کدی مانند <span className="font-mono font-bold">1234</span> معتبر است):
                </p>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="کد ۴ رقمی"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-center font-mono text-base tracking-widest"
                />
                <button
                  type="button"
                  onClick={handleConfirmOtp}
                  className="w-full rounded-xl bg-navy-800 py-2.5 text-sm font-bold text-gold-300"
                >
                  تأیید و نمایش شماره
                </button>
              </div>
            )}

            {otpStep === "revealed" && (
              <div className="space-y-3 text-center">
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <div className="text-xs text-emerald-700">شماره تماس مستقیم:</div>
                  <div dir="ltr" className="mt-1 text-xl font-extrabold text-navy-900">
                    {revealedNumber}
                  </div>
                </div>
                <p className="text-[11px] text-slate-500">
                  این تماس به صورت خودکار در سیستم CRM ثبت شد.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {callbackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSubmitCallback}
            className="w-full max-w-md space-y-3 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-base font-extrabold text-navy-900">درخواست تماس برای این ملک</h3>
              <button type="button" onClick={() => setCallbackModalOpen(false)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <p className="text-xs text-slate-600">
              شماره خود را بگذارید تا {listing.source === "مالک" ? "مالک" : "کارشناس مربوطه"} با شما تماس بگیرد.
            </p>
            <input
              type="text"
              required
              value={cbName}
              onChange={(e) => setCbName(e.target.value)}
              placeholder="نام و نام خانوادگی"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              value={cbPhone}
              onChange={(e) => setCbPhone(e.target.value)}
              placeholder="شماره موبایل"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-navy-800 py-2.5 text-sm font-bold text-gold-300"
            >
              ثبت درخواست تماس
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
