"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Settings,
  Layout,
  ShieldCheck,
  DatabaseBackup,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";
import PanelShell from "@/components/PanelShell";
import { useDemo } from "@/context/DemoContext";
import { CATEGORIES, SHIRAZ_NEIGHBORHOODS, formatToman } from "@/data/mockData";

export default function AdminPanelPage() {
  const {
    listings,
    setListings,
    consultants,
    setConsultants,
    showPrices,
    setShowPrices,
    heroTitle,
    setHeroTitle,
    heroSubtitle,
    setHeroSubtitle,
    showToast,
  } = useDemo();

  const [tab, setTab] = useState<"moderation" | "taxonomy" | "cms" | "security">("moderation");
  const [rejectReason, setRejectReason] = useState("");
  const [customCategories, setCustomCategories] = useState<string[]>([...CATEGORIES]);
  const [newCat, setNewCat] = useState("");
  const [customHoods, setCustomHoods] = useState<string[]>([...SHIRAZ_NEIGHBORHOODS]);
  const [newHood, setNewHood] = useState("");

  const pendingListings = listings.filter((l) => l.status === "در انتظار تأیید");
  const activeOrClosed = listings.filter((l) => l.status !== "در انتظار تأیید");

  const approveListing = (id: string) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "منتشرشده", lastVerifiedAt: "۱۴۰۵/۰۹/۲۷" } : l))
    );
    showToast(`آگهی ${id} تأیید و روی سایت عمومی منتشر شد.`);
  };

  const rejectListing = (id: string) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
    showToast(`آگهی ${id} با دلیل «${rejectReason || "عدم انطباق با قوانین"}» رد شد.`);
    setRejectReason("");
  };

  const toggleSoldStatus = (id: string) => {
    setListings((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        const nextStatus = l.status === "فروخته‌شده" ? "منتشرشده" : "فروخته‌شده";
        showToast(
          nextStatus === "فروخته‌شده"
            ? `مهر «فروخته شد» روی ${id} خورد و دکمه‌های تماس غیرفعال شد.`
            : `آگهی ${id} دوباره فعال و منتشر شد.`
        );
        return { ...l, status: nextStatus };
      })
    );
  };

  return (
    <PanelShell
      title="پنل مدیریت کل (ادمین)"
      subtitle="تأیید و پایش هوشمند آگهی‌ها، تنظیمات دسته‌بندی و قیمت، CMS بدون برنامه‌نویس، دسترسی‌ها و بکاپ"
      badge="ورود دومرحله‌ای (2FA) فعال"
    >
      {/* Privacy Boundary Banner */}
      <div className="flex items-center gap-2 rounded-2xl border border-navy-200 bg-navy-50 px-4 py-3 text-xs text-navy-900">
        <Lock className="h-4 w-4 shrink-0 text-navy-800" />
        <span>
          دسترسی ادمین شامل تمام بخش‌های سایت است <strong>به‌جز گاوصندوق داده‌های خصوصی مشاوران</strong> (تضمین‌شده در سطح اپلیکیشن و دیتابیس).
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "moderation", label: `صف تأیید و هشدار AI (${pendingListings.length})`, icon: AlertTriangle },
          { id: "taxonomy", label: "دسته‌بندی، محله‌ها و قیمت", icon: Settings },
          { id: "cms", label: "مدیریت محتوا (CMS)", icon: Layout },
          { id: "security", label: "نقش‌ها، امنیت و بکاپ", icon: ShieldCheck },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold ${
                tab === t.id
                  ? "bg-navy-800 text-gold-300"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Moderation & AI Alerts */}
      {tab === "moderation" && (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-base font-extrabold text-navy-900">
              آگهی‌های در انتظار تأیید ({pendingListings.length})
            </h2>
            {pendingListings.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
                همه آگهی‌های صف تأیید بررسی شده‌اند. می‌توانید از صفحه «ثبت آگهی مالک» یک آگهی جدید ارسال کنید.
              </div>
            ) : (
              pendingListings.map((l) => (
                <div
                  key={l.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-navy-700">{l.id}</span>
                      <h3 className="text-sm font-extrabold text-navy-900">{l.title}</h3>
                      <div className="text-xs text-slate-500">
                        منبع: {l.source} · {l.neighborhood} · {l.area} متر · {formatToman(l.price)}
                      </div>
                    </div>
                    <span className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                      در انتظار تأیید
                    </span>
                  </div>

                  {/* AI Moderation & Duplicate Alerts (Admin-Only) */}
                  {l.aiFlags && l.aiFlags.length > 0 && (
                    <div className="space-y-1.5 rounded-xl border border-crimson-100 bg-crimson-50 p-3 text-xs text-crimson-700">
                      {l.aiFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-1.5 font-bold">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          {flag}
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">{l.description}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => approveListing(l.id)}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      تأیید و انتشار
                    </button>
                    <input
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                      placeholder="دلیل رد آگهی (اختیاری)..."
                      className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => rejectListing(l.id)}
                      className="inline-flex items-center gap-1 rounded-xl bg-crimson-700 px-4 py-2 text-xs font-bold text-white hover:bg-crimson-800"
                    >
                      <XCircle className="h-4 w-4" />
                      رد با ذکر دلیل
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Manage Sold/Rented & Reactivate */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-base font-extrabold text-navy-900">
              مدیریت وضعیت فروش / اجاره و فعال‌سازی مجدد (بدون حذف فایل)
            </h2>
            <div className="space-y-2">
              {activeOrClosed.slice(0, 5).map((l) => (
                <div
                  key={l.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                >
                  <div>
                    <span className="ml-2 font-mono font-bold text-navy-800">{l.id}</span>
                    <span className="font-bold text-navy-900">{l.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 font-bold ${
                        l.status === "فروخته‌شده"
                          ? "bg-crimson-100 text-crimson-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {l.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSoldStatus(l.id)}
                      className="rounded-lg border border-navy-800 px-3 py-1 font-bold text-navy-800 hover:bg-navy-800 hover:text-gold-300"
                    >
                      {l.status === "فروخته‌شده" ? "فعال‌سازی دوباره" : "مهر فروخته شد"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Taxonomy, Price Visibility & Consultant Profiles */}
      {tab === "taxonomy" && (
        <div className="grid gap-5 md:grid-cols-2">
          {/* Global Price Visibility */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-navy-900">نمایش عمومی قیمت‌ها در سایت</h3>
                <p className="text-xs text-slate-500">
                  ادمین می‌تواند در شرایط خاص بازار نمایش قیمت‌ها را در کل سایت خاموش یا روشن کند.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPrices(!showPrices);
                  showToast(!showPrices ? "نمایش قیمت‌ها روشن شد." : "نمایش قیمت‌ها خاموش شد.");
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold ${
                  showPrices ? "bg-emerald-600 text-white" : "bg-crimson-700 text-white"
                }`}
              >
                {showPrices ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {showPrices ? "نمایش قیمت: روشن" : "نمایش قیمت: خاموش"}
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-navy-900">دسته‌بندی‌های ملک (قابل تغییر)</h3>
            <div className="flex flex-wrap gap-1.5">
              {customCategories.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-bold text-navy-800"
                >
                  {c}
                  <button
                    type="button"
                    onClick={() => setCustomCategories((p) => p.filter((x) => x !== c))}
                    className="text-crimson-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
                placeholder="دسته جدید (مثلاً سوله)..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newCat.trim()) return;
                  setCustomCategories((p) => [...p, newCat.trim()]);
                  setNewCat("");
                  showToast("دسته‌بندی جدید اضافه شد.");
                }}
                className="rounded-xl bg-navy-800 px-4 py-1.5 text-xs font-bold text-gold-300"
              >
                افزودن
              </button>
            </div>
          </div>

          {/* Neighborhoods */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <h3 className="text-sm font-extrabold text-navy-900">محله‌های شیراز</h3>
            <div className="flex flex-wrap gap-1.5">
              {customHoods.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1 rounded-lg bg-gold-100 px-2.5 py-1 text-xs font-bold text-navy-900"
                >
                  {h}
                  <button
                    type="button"
                    onClick={() => setCustomHoods((p) => p.filter((x) => x !== h))}
                    className="text-crimson-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newHood}
                onChange={(e) => setNewHood(e.target.value)}
                placeholder="محله جدید (مثلاً نیایش)..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newHood.trim()) return;
                  setCustomHoods((p) => [...p, newHood.trim()]);
                  setNewHood("");
                  showToast("محله جدید اضافه شد.");
                }}
                className="rounded-xl bg-navy-800 px-4 py-1.5 text-xs font-bold text-gold-300"
              >
                افزودن
              </button>
            </div>
          </div>

          {/* Hide/Show Consultant Profiles */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
            <h3 className="mb-3 text-sm font-extrabold text-navy-900">
              نمایش یا مخفی‌سازی پروفایل عمومی مشاوران
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {consultants.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-bold text-navy-900">{c.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setConsultants((prev) =>
                        prev.map((x) =>
                          x.id === c.id ? { ...x, publicVisible: !x.publicVisible } : x
                        )
                      );
                      showToast(`وضعیت نمایش پروفایل ${c.name} تغییر یافت.`);
                    }}
                    className={`rounded-lg px-3 py-1 font-bold ${
                      c.publicVisible
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {c.publicVisible ? "قابل مشاهده" : "مخفی شده"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: No-Code CMS */}
      {tab === "cms" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
          <h2 className="text-base font-extrabold text-navy-900">
            مدیریت محتوای سایت بدون نیاز به برنامه‌نویس (CMS)
          </h2>
          <p className="text-xs text-slate-500">
            تغییرات زیر بلافاصله روی صفحه اصلی سایت اعمال می‌شوند.
          </p>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">تیتر اصلی بنر صفحه اول</label>
            <input
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">زیرتیتر صفحه اول</label>
            <textarea
              rows={2}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => showToast("تغییرات CMS ذخیره شد — در صفحه اصلی قابل مشاهده است.")}
            className="rounded-xl bg-navy-800 px-6 py-2.5 text-xs font-bold text-gold-300"
          >
            ذخیره تغییرات CMS
          </button>
        </div>
      )}

      {/* Tab 4: Security, RBAC & Backups */}
      {tab === "security" && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-extrabold text-navy-900">ماتریس نقش‌ها و دسترسی‌ها (RBAC قابل توسعه)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-2.5">نقش</th>
                    <th className="p-2.5">تأیید آگهی و CMS</th>
                    <th className="p-2.5">گزارش مدیریتی</th>
                    <th className="p-2.5">ارجاع درخواست</th>
                    <th className="p-2.5">گاوصندوق خصوصی مشاور</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ["ادمین", "✓", "✓", "✓", "✕ (ممنوع)"],
                    ["مدیریت", "✕", "✓", "مشاهده", "✕ (ممنوع)"],
                    ["مسئول ارجاع", "✕", "✕", "✓", "✕ (ممنوع)"],
                    ["مشاور", "فقط فایل خود", "فقط آمار خود", "دریافت", "✓ (فقط خود مشاور)"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (
                        <td
                          key={i}
                          className={`p-2.5 ${
                            i === 0
                              ? "font-bold text-navy-900"
                              : cell.includes("ممنوع")
                              ? "font-bold text-crimson-700"
                              : ""
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-extrabold text-navy-900">
                <DatabaseBackup className="h-5 w-5 text-emerald-600" />
                پشتیبان‌گیری خودکار روزانه و تست بازیابی
              </div>
              <p className="mt-2 text-xs text-slate-600">
                آخرین بکاپ خودکار: <strong>۱۴۰۵/۰۹/۲۷ ساعت ۰۳:۰۰ بامداد</strong> (سرور داخلی ایران)
              </p>
              <p className="mt-1 text-xs text-emerald-700">
                آخرین آزمایش بازیابی (Restore Test): موفق ✓
              </p>
              <button
                type="button"
                onClick={() => showToast("ورود دسته‌ای فایل‌ها و قراردادهای فعلی (Excel/CSV Import) آماده است.")}
                className="mt-3 rounded-xl border border-navy-800 px-4 py-2 text-xs font-bold text-navy-800 hover:bg-navy-800 hover:text-gold-300"
              >
                ورود فایل‌ها و قراردادهای فعلی (Import)
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-extrabold text-navy-900">سابقه عملیات اخیر (Audit Log)</h3>
              <ul className="mt-2 space-y-1.5 text-[11px] text-slate-600">
                <li>• ۱۴۰۵/۰۹/۲۷ - ورود دومرحله‌ای ادمین از IP داخلی (موفق)</li>
                <li>• ۱۴۰۵/۰۹/۲۶ - تأیید آگهی AML-1405-1004 توسط ادمین</li>
                <li>• ۱۴۰۵/۰۹/۲۵ - خروجی اکسل داشبورد توسط مدیریت</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </PanelShell>
  );
}
