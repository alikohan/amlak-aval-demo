"use client";

import React, { useState } from "react";
import {
  Lock,
  Sparkles,
  Bell,
  FileText,
  Calendar,
  Search,
  EyeOff,
  CheckCircle2,
  Plus,
} from "lucide-react";
import PanelShell from "@/components/PanelShell";
import { useDemo } from "@/context/DemoContext";
import {
  INITIAL_PRIVATE_APPOINTMENTS,
  INITIAL_PRIVATE_FILES,
  SHIRAZ_NEIGHBORHOODS,
  formatToman,
} from "@/data/mockData";

export default function ConsultantPanelPage() {
  const { listings, setListings, showToast } = useDemo();
  const [tab, setTab] = useState<"files" | "private" | "ai_create" | "reminders">("files");
  const [search, setSearch] = useState("");
  const [privateFiles, setPrivateFiles] = useState(INITIAL_PRIVATE_FILES);
  const [appointments, setAppointments] = useState(INITIAL_PRIVATE_APPOINTMENTS);

  // AI Attribute Extraction Demo State
  const [rawText, setRawText] = useState(
    "آپارتمان ۱۶۰ متری ۳ خوابه طبقه ۴ سند تک‌برگ در قدوسی غربی با آسانسور و پارکینگ قیمت ۱۵ میلیارد"
  );
  const [extracted, setExtracted] = useState<null | {
    category: string;
    neighborhood: string;
    area: string;
    bedrooms: string;
    priceBillion: string;
    deedType: string;
    isPrivate: boolean;
  }>(null);

  const myConsultantId = "c-1"; // امیرحسین رضایی
  const myPublished = listings.filter(
    (l) =>
      l.consultantId === myConsultantId &&
      (l.title.includes(search) || l.id.toLowerCase().includes(search.toLowerCase()))
  );
  const otherConsultantsListings = listings.filter(
    (l) => l.consultantId && l.consultantId !== myConsultantId && l.status === "منتشرشده"
  );

  const runAiExtraction = () => {
    const hood = SHIRAZ_NEIGHBORHOODS.find((h) => rawText.includes(h)) || "قدوسی غربی";
    const areaMatch = rawText.match(/(\d+)\s*متر/);
    const bedMatch = rawText.match(/([۱-۵1-5])\s*خواب/);
    const priceMatch = rawText.match(/(\d+)\s*میلیارد/);

    setExtracted({
      category: rawText.includes("ویلا") ? "خانه و ویلا" : "آپارتمان",
      neighborhood: hood,
      area: areaMatch ? areaMatch[1] : "160",
      bedrooms: bedMatch ? bedMatch[1].replace("۳", "3").replace("۲", "2") : "3",
      priceBillion: priceMatch ? priceMatch[1] : "15",
      deedType: rawText.includes("تک‌برگ") || rawText.includes("تک برگ") ? "تک‌برگ" : "قولنامه‌ای",
      isPrivate: false,
    });
    showToast("مشخصات با هوش مصنوعی استخراج شد — لطفاً پیش از ثبت نهایی بررسی و تأیید کنید.");
  };

  const confirmAndSaveExtracted = () => {
    if (!extracted) return;
    if (extracted.isPrivate) {
      setPrivateFiles((prev) => [
        {
          id: `PRV-${Math.floor(110 + Math.random() * 80)}`,
          title: `${extracted.category} ${extracted.area} متری — ${extracted.neighborhood}`,
          ownerName: "مالک خصوصی (رمزنگاری‌شده)",
          ownerPhone: "0917-***-****",
          neighborhood: extracted.neighborhood,
          price: Number(extracted.priceBillion) * 1_000_000_000,
          area: Number(extracted.area),
          notes: rawText,
          updatedAt: "۱۴۰۵/۰۹/۲۷",
        },
        ...prev,
      ]);
      showToast("فایل با رمزنگاری اختصاصی در گاوصندوق خصوصی شما ذخیره شد.");
      setTab("private");
    } else {
      setListings((prev) => [
        {
          id: `AML-1405-${Math.floor(1020 + Math.random() * 800)}`,
          title: `${extracted.category} ${extracted.area} متری ${extracted.bedrooms} خوابه — ${extracted.neighborhood}`,
          dealType: "فروش",
          category: extracted.category as "آپارتمان" | "خانه و ویلا",
          city: "شیراز",
          neighborhood: extracted.neighborhood,
          addressApprox: `شیراز، ${extracted.neighborhood}`,
          price: Number(extracted.priceBillion) * 1_000_000_000,
          area: Number(extracted.area),
          bedrooms: Number(extracted.bedrooms),
          floor: 4,
          totalFloors: 6,
          buildYear: 1403,
          deedType: extracted.deedType as "تک‌برگ" | "قولنامه‌ای",
          amenities: ["آسانسور", "پارکینگ مسقف"],
          source: "مشاور",
          consultantId: myConsultantId,
          ownerVerified: true,
          status: "در انتظار تأیید",
          lastVerifiedAt: "۱۴۰۵/۰۹/۲۷",
          expiresAt: "۱۴۰۵/۱۰/۲۷",
          hasVideo: false,
          images: ["luxury-apt-2"],
          mapPos: { x: 38, y: 40 },
          description: rawText,
          priceHistory: [
            {
              date: "۱۴۰۵/۰۹/۲۷",
              price: Number(extracted.priceBillion) * 1_000_000_000,
              note: "ثبت توسط مشاور",
            },
          ],
        },
        ...prev,
      ]);
      showToast("فایل پس از تأیید شما برای انتشار به صف ادمین ارسال شد.");
      setTab("files");
    }
    setExtracted(null);
  };

  return (
    <PanelShell
      title="پنل اختصاصی مشاور — امیرحسین رضایی"
      subtitle="مدیریت فایل‌های منتشرشده و خصوصی، مشتریان، بازدیدها و پورسانت شخصی"
      badge="کارشناس ارشد املاک اول"
    >
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "فایل‌های منتشرشده من", val: `${myPublished.length} فایل` },
          { label: "فایل‌های خصوصی (رمزنگاری‌شده)", val: `${privateFiles.length} فایل` },
          { label: "معاملات ۶ ماه اخیر", val: "۱۴ معامله" },
          { label: "پورسانت محاسبه‌شده (فصل)", val: "۱۴۸ میلیون تومان" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-[11px] text-slate-500">{kpi.label}</div>
            <div className="mt-1 text-lg font-extrabold text-navy-900">{kpi.val}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "files", label: "فایل‌های منتشرشده و همکاران", icon: FileText },
          { id: "private", label: "گاوصندوق خصوصی (محرمانه)", icon: Lock },
          { id: "ai_create", label: "ثبت فایل با استخراج هوشمند AI", icon: Sparkles },
          { id: "reminders", label: "قرارها و یادآورها", icon: Calendar },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                tab === t.id
                  ? "bg-navy-800 text-gold-300 shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Published & Other Consultants */}
      {tab === "files" && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-extrabold text-navy-900">فایل‌های ثبت‌شده من</h2>
              <div className="relative w-64">
                <Search className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="جستجو با شناسه یا عنوان..."
                  className="w-full rounded-xl border border-slate-200 py-2 pl-3 pr-9 text-xs"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-3">شناسه</th>
                    <th className="p-3">عنوان</th>
                    <th className="p-3">محله</th>
                    <th className="p-3">قیمت</th>
                    <th className="p-3">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {myPublished.map((l) => (
                    <tr key={l.id}>
                      <td className="p-3 font-mono font-bold text-navy-800">{l.id}</td>
                      <td className="p-3 font-semibold text-navy-900">{l.title}</td>
                      <td className="p-3">{l.neighborhood}</td>
                      <td className="p-3 font-bold">{formatToman(l.price)}</td>
                      <td className="p-3">
                        <span className="rounded-md bg-emerald-50 px-2 py-1 font-bold text-emerald-700">
                          {l.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-extrabold text-navy-900">
                آگهی‌های سایر مشاوران (جهت همکاری مشترک)
              </h2>
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                <EyeOff className="h-3.5 w-3.5" />
                شماره مالک مخفی است
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {otherConsultantsListings.slice(0, 4).map((l) => (
                <div
                  key={l.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-navy-900">{l.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {l.id} · {l.area} متر · {formatToman(l.price || l.rahn || 0)}
                    </div>
                  </div>
                  <span className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-slate-500">
                    شماره مالک: محرمانه
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Private Vault */}
      {tab === "private" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900">
            <div className="flex items-center gap-2 font-extrabold">
              <Lock className="h-4 w-4 text-emerald-700" />
              تضمین محرمانگی مطلق (Zero-Admin-Visibility)
            </div>
            <p className="mt-1 leading-6 text-emerald-800">
              فایل‌های خصوصی، مشتریان و قرارهای این بخش با کلید اختصاصی شما (AES-256-GCM + PostgreSQL RLS) رمزنگاری و ایزوله شده‌اند. نه ادمین، نه مدیریت و نه سایر مشاوران در هیچ صفحه، گزارش، خروجی یا بکاپ دیتابیس به این داده‌ها دسترسی ندارند.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {privateFiles.map((pf) => (
              <div
                key={pf.id}
                className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1 rounded-md bg-navy-800 px-2 py-0.5 font-mono font-bold text-gold-300">
                    <Lock className="h-3 w-3" />
                    {pf.id}
                  </span>
                  <span className="text-slate-400">به‌روزرسانی: {pf.updatedAt}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-extrabold text-navy-900">{pf.title}</h3>
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <div>مالک: <strong>{pf.ownerName}</strong> ({pf.ownerPhone})</div>
                  <div>محله: {pf.neighborhood} · {pf.area} متر · {formatToman(pf.price)}</div>
                </div>
                <p className="mt-3 rounded-xl bg-slate-50 p-2.5 text-[11px] text-slate-600">
                  {pf.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: AI Attribute Extraction */}
      {tab === "ai_create" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-navy-900">
              <Sparkles className="h-5 w-5 text-gold-600" />
              ثبت سریع فایل با استخراج هوشمند مشخصات
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              متن یا توضیح ملک را بنویسید؛ هوش مصنوعی گزینه‌ها را پر می‌کند و ثبت نهایی تنها پس از تأیید شما انجام می‌شود.
            </p>
          </div>

          <div className="space-y-3">
            <textarea
              rows={3}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:bg-white"
            />
            <button
              type="button"
              onClick={runAiExtraction}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-xs font-extrabold text-navy-900 hover:bg-gold-300"
            >
              <Sparkles className="h-4 w-4" />
              استخراج هوشمند مشخصات از متن
            </button>
          </div>

          {extracted && (
            <div className="space-y-4 rounded-2xl border border-gold-300 bg-gold-50/60 p-5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-navy-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                مشخصات استخراج‌شده (قابل ویرایش پیش از تأیید نهایی):
              </div>
              <div className="grid gap-3 sm:grid-cols-3 text-xs">
                <div>
                  <label className="mb-1 block font-bold text-slate-700">دسته‌بندی</label>
                  <input
                    value={extracted.category}
                    onChange={(e) => setExtracted({ ...extracted, category: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">محله</label>
                  <input
                    value={extracted.neighborhood}
                    onChange={(e) => setExtracted({ ...extracted, neighborhood: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">متراژ (متر)</label>
                  <input
                    value={extracted.area}
                    onChange={(e) => setExtracted({ ...extracted, area: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">تعداد خواب</label>
                  <input
                    value={extracted.bedrooms}
                    onChange={(e) => setExtracted({ ...extracted, bedrooms: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">قیمت (میلیارد)</label>
                  <input
                    value={extracted.priceBillion}
                    onChange={(e) => setExtracted({ ...extracted, priceBillion: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-700">نوع سند</label>
                  <input
                    value={extracted.deedType}
                    onChange={(e) => setExtracted({ ...extracted, deedType: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-navy-900">
                <input
                  type="checkbox"
                  checked={extracted.isPrivate}
                  onChange={(e) => setExtracted({ ...extracted, isPrivate: e.target.checked })}
                  className="h-4 w-4 accent-navy-800"
                />
                ذخیره به عنوان «فایل خصوصی» در گاوصندوق رمزنگاری‌شده من (عدم نمایش به ادمین و سایت)
              </label>

              <button
                type="button"
                onClick={confirmAndSaveExtracted}
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 px-6 py-2.5 text-xs font-bold text-gold-300 hover:bg-navy-700"
              >
                <Plus className="h-4 w-4" />
                تأیید و ثبت نهایی فایل
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Reminders */}
      {tab === "reminders" && (
        <div className="space-y-4">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-navy-800 px-2.5 py-0.5 text-[11px] font-bold text-gold-300">
                    {apt.type}
                  </span>
                  <span className="text-sm font-extrabold text-navy-900">{apt.clientName}</span>
                  <span className="text-xs text-slate-500">({apt.clientPhone})</span>
                </div>
                <div className="mt-1.5 text-xs text-slate-600">
                  ملک: {apt.propertyRef} · تاریخ: <strong>{apt.date}</strong> ساعت <strong>{apt.time}</strong>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setAppointments((prev) =>
                      prev.map((x) =>
                        x.id === apt.id ? { ...x, reminderMorning: !x.reminderMorning } : x
                      )
                    );
                    showToast("تنظیمات یادآور صبحگاهی به‌روزرسانی شد.");
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold ${
                    apt.reminderMorning ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <Bell className="h-3.5 w-3.5" />
                  یادآور صبحگاهی
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAppointments((prev) =>
                      prev.map((x) =>
                        x.id === apt.id ? { ...x, reminder30Min: !x.reminder30Min } : x
                      )
                    );
                    showToast("تنظیمات یادآور ۳۰ دقیقه پیش از قرار به‌روزرسانی شد.");
                  }}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-bold ${
                    apt.reminder30Min ? "bg-gold-200 text-navy-900" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <Bell className="h-3.5 w-3.5" />
                  یادآور نیم ساعت قبل
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </PanelShell>
  );
}
