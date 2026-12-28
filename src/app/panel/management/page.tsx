"use client";

import React, { useState } from "react";
import { Download, FileSpreadsheet, TrendingUp, Users, Award } from "lucide-react";
import PanelShell from "@/components/PanelShell";
import { useDemo } from "@/context/DemoContext";

export default function ManagementDashboardPage() {
  const { consultants, contracts, showToast } = useDemo();
  const [period, setPeriod] = useState("۶ ماه اخیر (۱۴۰۵)");

  const totalVolume = consultants.reduce((acc, c) => acc + c.totalVolumeBillion, 0);
  const totalDeals = consultants.reduce((acc, c) => acc + c.dealsLast6Months, 0);
  const maxVol = Math.max(...consultants.map((c) => c.totalVolumeBillion));

  return (
    <PanelShell
      title="داشبورد مدیریتی و گزارش عملکرد"
      subtitle="رصد عملکرد کل مجموعه و پرونده هر مشاور به‌طور جداگانه با فیلتر زمانی و خروجی اکسل و PDF"
      badge="سطح دسترسی: مدیریت"
    >
      {/* Controls & Exports */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold text-slate-700">بازه زمانی گزارش:</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-bold text-navy-900"
          >
            <option>ماه جاری (آذر ۱۴۰۵)</option>
            <option>فصل پاییز ۱۴۰۵</option>
            <option>۶ ماه اخیر (۱۴۰۵)</option>
            <option>کل سال ۱۴۰۵</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => showToast(`خروجی اکسل (XLSX) گزارش «${period}» آماده دانلود شد.`)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
          >
            <FileSpreadsheet className="h-4 w-4" />
            خروجی اکسل
          </button>
          <button
            type="button"
            onClick={() => showToast(`گزارش رسمی PDF برای «${period}» تولید شد.`)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 px-4 py-2 text-xs font-bold text-gold-300 hover:bg-navy-700"
          >
            <Download className="h-4 w-4" />
            خروجی PDF
          </button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "حجم کل معاملات", val: `${totalVolume} میلیارد تومان`, icon: TrendingUp },
          { label: "تعداد معاملات موفق", val: `${totalDeals} معامله`, icon: Award },
          { label: "قراردادهای ثبت‌شده", val: `${contracts.length} پرونده`, icon: FileSpreadsheet },
          { label: "مشاوران فعال", val: `${consultants.length} کارشناس`, icon: Users },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{k.label}</span>
                <Icon className="h-4 w-4 text-gold-600" />
              </div>
              <div className="mt-2 text-xl font-extrabold text-navy-900">{k.val}</div>
            </div>
          );
        })}
      </div>

      {/* Visual Bar Chart of Consultant Volume */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-base font-extrabold text-navy-900">
          مقایسه حجم معاملات مشاوران ({period})
        </h2>
        <div className="space-y-4">
          {consultants.map((c) => {
            const pct = Math.round((c.totalVolumeBillion / maxVol) * 100);
            return (
              <div key={c.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-navy-900">
                    {c.name} ({c.dealsLast6Months} معامله)
                  </span>
                  <span className="font-extrabold text-gold-700">
                    {c.totalVolumeBillion} میلیارد تومان
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full rounded-full bg-gradient-to-l from-navy-800 to-gold-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Consultant Dossiers Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-base font-extrabold text-navy-900">پرونده عملکرد و پورسانت هر مشاور</h2>
          <p className="mt-0.5 text-[11px] text-slate-500">
            شامل اطلاعات هویتی، مدت همکاری، قراردادهای رسمی بنگاه و پورسانت (داده‌های خصوصی مشاوران در این گزارش لحاظ نمی‌شود).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3.5">نام مشاور</th>
                <th className="p-3.5">کد ملی (ماسک‌شده)</th>
                <th className="p-3.5">مدت همکاری</th>
                <th className="p-3.5">درصد توافقی</th>
                <th className="p-3.5">معاملات ۶ ماه</th>
                <th className="p-3.5">حجم معاملات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {consultants.map((c) => (
                <tr key={c.id}>
                  <td className="p-3.5 font-bold text-navy-900">{c.name}</td>
                  <td className="p-3.5 font-mono text-slate-600">{c.nationalIdMasked}</td>
                  <td className="p-3.5">{c.tenureMonths} ماه</td>
                  <td className="p-3.5 font-bold text-navy-800">{c.commissionRate}٪</td>
                  <td className="p-3.5 font-bold text-emerald-700">{c.dealsLast6Months}</td>
                  <td className="p-3.5 font-extrabold text-navy-900">
                    {c.totalVolumeBillion} میلیارد تومان
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PanelShell>
  );
}
