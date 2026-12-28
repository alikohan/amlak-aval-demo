"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  Search,
  MapPin,
  ArrowLeft,
  Crown,
  BadgeCheck,
  Building2,
  Home,
  Trees,
  Store,
  Briefcase,
  Gem,
  HardHat,
  BookOpen,
  PhoneCall,
} from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { ARTICLES, PropertyCategory, SHIRAZ_NEIGHBORHOODS } from "@/data/mockData";
import PropertyCard from "@/components/PropertyCard";

const CATEGORY_CARDS: { name: PropertyCategory; icon: React.ElementType; desc: string }[] = [
  { name: "آپارتمان", icon: Building2, desc: "مسکونی و نوساز" },
  { name: "خانه و ویلا", icon: Home, desc: "دوبلکس و مشجر" },
  { name: "زمین و باغ", icon: Trees, desc: "باغ‌شهر و ساخت" },
  { name: "تجاری", icon: Store, desc: "مغازه و پاساژ" },
  { name: "اداری", icon: Briefcase, desc: "مطب و دفتر کار" },
  { name: "لوکس", icon: Gem, desc: "پنت‌هاوس و برند" },
  { name: "پروژه‌ها", icon: HardHat, desc: "پیش‌فروش معتبر" },
];

export default function HomePage() {
  const router = useRouter();
  const { heroTitle, heroSubtitle, listings, consultants, showToast } = useDemo();
  const [aiQuery, setAiQuery] = useState("");
  const [aiChips, setAiChips] = useState<string[]>([]);
  const [aiOnline, setAiOnline] = useState(true);

  const publishedListings = listings.filter((l) => l.status !== "در انتظار تأیید");

  const parseConversationalQuery = (text: string) => {
    const chips: string[] = [];
    if (!aiOnline) {
      showToast("سرویس هوش مصنوعی غیرفعال است — جستجو به حالت عادی انجام می‌شود.");
      router.push(`/listings?q=${encodeURIComponent(text)}`);
      return;
    }
    const foundHood = SHIRAZ_NEIGHBORHOODS.find((h) => text.includes(h));
    if (foundHood) chips.push(`محله: ${foundHood}`);
    if (text.includes("اجاره") || text.includes("رهن")) chips.push("معامله: رهن و اجاره");
    else if (text.includes("پیش")) chips.push("معامله: پیش‌فروش");
    else chips.push("معامله: فروش");

    if (text.includes("۳ خواب") || text.includes("3 خواب")) chips.push("تعداد خواب: ۳");
    else if (text.includes("۲ خواب") || text.includes("2 خواب")) chips.push("تعداد خواب: ۲");

    if (text.includes("ویلا")) chips.push("نوع ملک: خانه و ویلا");
    else if (text.includes("اداری")) chips.push("نوع ملک: اداری");
    else if (text.includes("لوکس")) chips.push("نوع ملک: لوکس");
    else chips.push("نوع ملک: آپارتمان");

    if (text.match(/\d+\s*میلیارد/)) {
      const m = text.match(/(\d+)\s*میلیارد/);
      if (m) chips.push(`سقف قیمت: ${m[1]} میلیارد تومان`);
    }

    setAiChips(chips);
    showToast("متن شما به فیلترهای قابل اصلاح تبدیل شد (فقط آگهی‌های واقعی نمایش داده می‌شوند).");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-900 via-navy-800 to-navy-700 py-14 text-white md:py-20">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-navy-900/60 px-4 py-1.5 text-xs font-semibold text-gold-300">
            <Sparkles className="h-3.5 w-3.5" />
            املاک اول شیراز · تجربه هوشمند خرید، فروش و سرمایه‌گذاری
          </span>

          <h1 className="mt-5 text-2xl font-extrabold leading-tight md:text-4xl lg:text-5xl">
            {heroTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 md:text-base">
            {heroSubtitle}
          </p>

          {/* AI Conversational Search Box */}
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-gold-400/30 bg-white p-3 text-right text-slate-800 shadow-2xl">
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Sparkles className="pointer-events-none absolute right-3 top-3.5 h-5 w-5 text-gold-600" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && aiQuery.trim()) parseConversationalQuery(aiQuery);
                  }}
                  placeholder="مثلاً: آپارتمان ۳ خوابه در قدوسی غربی تا ۱۷ میلیارد یا ویلا در قصرالدشت..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-3 pr-10 text-sm outline-none transition focus:border-navy-600 focus:bg-white"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  aiQuery.trim()
                    ? parseConversationalQuery(aiQuery)
                    : router.push("/listings")
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-800 px-6 py-3 text-sm font-bold text-gold-300 transition hover:bg-navy-700"
              >
                <Search className="h-4 w-4" />
                جستجوی هوشمند
              </button>
            </div>

            {/* Sample prompts + fallback toggle */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
              <div className="flex flex-wrap items-center gap-1.5">
                <span>نمونه:</span>
                {[
                  "آپارتمان ۳ خوابه قدوسی غربی تا ۱۷ میلیارد",
                  "واحد اداری رهن و اجاره ستارخان",
                  "ویلا قصرالدشت",
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setAiQuery(sample);
                      parseConversationalQuery(sample);
                    }}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-navy-800 hover:bg-gold-100"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAiOnline(!aiOnline)}
                className="text-[11px] underline decoration-dotted hover:text-navy-800"
              >
                وضعیت AI: {aiOnline ? "متصل" : "قطع (حالت عادی)"}
              </button>
            </div>

            {/* Editable AI Extracted Chips */}
            {aiChips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold-300 bg-gold-50 p-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-navy-800">فیلترهای استخراج‌شده:</span>
                  {aiChips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-navy-800 shadow-sm"
                    >
                      {chip}
                      <button
                        type="button"
                        onClick={() => setAiChips((prev) => prev.filter((c) => c !== chip))}
                        className="text-crimson-700 hover:font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/listings?q=${encodeURIComponent(aiQuery)}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-navy-800 px-3 py-1.5 text-xs font-bold text-gold-300 hover:bg-navy-700"
                >
                  مشاهده آگهی‌های واقعی
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
            <Link
              href="/listings?view=map"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 font-semibold text-white backdrop-blur-sm hover:bg-white/20"
            >
              <MapPin className="h-4 w-4 text-gold-400" />
              جستجو روی نقشه شیراز
            </Link>
            <Link
              href="/submit-listing"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-4 py-2.5 font-bold text-navy-900 hover:bg-gold-300"
            >
              ثبت آگهی مستقیم توسط مالک
            </Link>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gold-400/50 bg-navy-900/50 px-4 py-2.5 font-semibold text-gold-200 hover:bg-navy-900"
            >
              <PhoneCall className="h-4 w-4" />
              درخواست مشاوره تخصصی
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto -mt-6 max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/listings?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md"
              >
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-bold text-navy-900">{cat.name}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{cat.desc}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Listings */}
      <section className="mx-auto mt-14 max-w-7xl px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-gold-600">فایل‌های تأییدشده املاک اول</span>
            <h2 className="mt-1 text-2xl font-extrabold text-navy-900">جدیدترین و برترین آگهی‌ها</h2>
          </div>
          <Link
            href="/listings"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy-800 hover:text-gold-600"
          >
            مشاهده همه آگهی‌ها
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {publishedListings.slice(0, 6).map((item) => (
            <PropertyCard key={item.id} listing={item} />
          ))}
        </div>
      </section>

      {/* VIP Customer Club Banner */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-navy-900 via-navy-800 to-navy-700 p-8 text-white shadow-xl md:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/20 px-3 py-1 text-xs font-bold text-gold-300">
                <Crown className="h-4 w-4" />
                باشگاه مشتریان VIP املاک اول
              </span>
              <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">
                کد معرف، تخفیف کمیسیون از سهم بنگاه و آفرهای گردشگری VIP
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                مالکان جذب‌شده از سایت، مشتریان تمدیدی و اعضای ویژه از تخفیف‌های اختصاصی کمیسیون و بسته‌های ویژه گردشگری بهره‌مند می‌شوند.
              </p>
            </div>
            <Link
              href="/club"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-400 px-6 py-3.5 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-gold-300"
            >
              ورود به باشگاه VIP
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Top Consultants */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-gold-600">کارشناسان احراز هویت‌شده</span>
            <h2 className="mt-1 text-2xl font-extrabold text-navy-900">تیم مشاوران املاک اول</h2>
          </div>
          <Link
            href="/consultants"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy-800 hover:text-gold-600"
          >
            همه مشاوران
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {consultants
            .filter((c) => c.publicVisible)
            .map((c) => (
              <Link
                key={c.id}
                href={`/consultants/${c.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.avatarBg} text-lg font-extrabold text-gold-200`}
                  >
                    {c.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 font-bold text-navy-900">
                      {c.name}
                      {c.verified && <BadgeCheck className="h-4 w-4 text-emerald-600" />}
                    </div>
                    <div className="text-xs text-slate-500">{c.roleTitle}</div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-xs">
                  <div>
                    <div className="font-extrabold text-navy-800">
                      {c.activeFiles.toLocaleString("fa-IR")}
                    </div>
                    <div className="text-[11px] text-slate-500">فایل فعال</div>
                  </div>
                  <div className="border-r border-slate-200">
                    <div className="font-extrabold text-gold-600">
                      {c.dealsLast6Months.toLocaleString("fa-IR")}
                    </div>
                    <div className="text-[11px] text-slate-500">معامله ۶ ماه اخیر</div>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* Magazine Preview */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold text-gold-600">محتوای آموزشی و تحلیل بازار</span>
            <h2 className="mt-1 text-2xl font-extrabold text-navy-900">مجله املاک اول</h2>
          </div>
          <Link
            href="/magazine"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy-800 hover:text-gold-600"
          >
            آرشیو مقالات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {ARTICLES.map((art) => (
            <Link
              key={art.id}
              href="/magazine"
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-gold-400 hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between text-[11px]">
                <span className="rounded-md bg-navy-50 px-2.5 py-1 font-bold text-navy-800">
                  {art.category}
                </span>
                <span className="text-slate-400">{art.date}</span>
              </div>
              <h3 className="text-base font-bold text-navy-900">{art.title}</h3>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                {art.excerpt}
              </p>
              <div className="mt-auto flex items-center gap-1 pt-4 text-xs font-bold text-gold-700">
                <BookOpen className="h-3.5 w-3.5" />
                {art.readTime}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
