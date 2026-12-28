"use client";

import React, { useState } from "react";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function CareersPage() {
  const { showToast } = useDemo();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3.5 py-1 text-xs font-bold text-navy-900">
          <Briefcase className="h-3.5 w-3.5 text-gold-700" />
          جذب مشاوران حرفه‌ای
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-navy-900">همکاری با املاک اول شیراز</h1>
        <p className="mt-1 text-xs text-slate-600">
          محیط حرفه‌ای در خیابان قدوسی غربی، پنل اختصاصی محرمانه برای هر مشاور و سیستم پورسانت شفاف.
        </p>
      </div>

      {submitted ? (
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h2 className="mt-3 text-lg font-extrabold text-navy-900">درخواست همکاری شما ثبت شد</h2>
          <p className="mt-1 text-xs text-slate-500">
            واحد منابع انسانی املاک اول پس از بررسی رزومه با شما تماس می‌گیرد.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
            showToast("فرم درخواست همکاری با موفقیت ارسال شد.");
          }}
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">نام و نام خانوادگی</label>
              <input required className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">شماره تماس</label>
              <input required type="tel" className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">سابقه فعالیت در املاک</label>
              <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
                <option>تازه‌کار / علاقه‌مند به آموزش</option>
                <option>۱ تا ۳ سال سابقه</option>
                <option>بیش از ۳ سال سابقه حرفه‌ای</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">حوزه تخصصی</label>
              <select className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
                <option>فروش آپارتمان</option>
                <option>املاک لوکس و پنت‌هاوس</option>
                <option>ویلا، زمین و مشارکت</option>
                <option>رهن و اجاره / اداری و تجاری</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">توضیحات و سوابق</label>
            <textarea rows={3} className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm" />
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-navy-800 py-3.5 text-sm font-extrabold text-gold-300 hover:bg-navy-700"
          >
            ارسال درخواست همکاری
          </button>
        </form>
      )}
    </div>
  );
}
