"use client";

import React, { useState } from "react";
import { PhoneCall, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useDemo } from "@/context/DemoContext";
import { SHIRAZ_NEIGHBORHOODS } from "@/data/mockData";

export default function ConsultationPage() {
  const { setLeads, showToast } = useDemo();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("۱۰ تا ۱۵ میلیارد تومان");
  const [goal, setGoal] = useState("خرید آپارتمان مسکونی");
  const [hood, setHood] = useState("قدوسی غربی");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeads((prev) => [
      {
        id: `LD-${Math.floor(500 + Math.random() * 400)}`,
        name,
        phone,
        source: "فرم مشاوره",
        status: "فعال",
        budget,
        goal: `${goal} در ${hood}${notes ? ` — ${notes}` : ""}`,
        createdAt: "۱۴۰۵/۰۹/۲۷ - هم‌اکنون",
      },
      ...prev,
    ]);
    setDone(true);
    showToast("درخواست مشاوره شما به پنل مسئول ارجاع ارسال شد.");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3.5 py-1 text-xs font-bold text-navy-800">
          <PhoneCall className="h-3.5 w-3.5 text-gold-600" />
          مشاوره تخصصی رایگان
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-navy-900">فرم درخواست مشاوره ملک</h1>
        <p className="mt-1 text-xs text-slate-600">
          درخواست شما مستقیماً به «مسئول ارجاع» ارسال شده و به متخصص‌ترین مشاور محله مورد نظر ارجاع داده می‌شود.
        </p>
      </div>

      {done ? (
        <div className="rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h2 className="mt-4 text-xl font-extrabold text-navy-900">درخواست شما ثبت شد</h2>
          <p className="mt-2 text-xs text-slate-600">
            می‌توانید در پنل «مسئول ارجاع» این درخواست را مشاهده و به یکی از مشاوران ارجاع دهید.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/panel/dispatch"
              className="inline-flex items-center gap-1 rounded-xl bg-navy-800 px-5 py-2.5 text-xs font-bold text-gold-300"
            >
              مشاهده در پنل مسئول ارجاع
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">نام و نام خانوادگی</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً دکتر محمدی"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">شماره موبایل</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0917xxxxxxx"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">بودجه تقریبی</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                <option>تا ۸ میلیارد تومان</option>
                <option>۱۰ تا ۱۵ میلیارد تومان</option>
                <option>۱۵ تا ۲۵ میلیارد تومان</option>
                <option>بالای ۲۵ میلیارد تومان</option>
                <option>رهن و اجاره</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">هدف معامله</label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              >
                <option>خرید آپارتمان مسکونی</option>
                <option>سرمایه‌گذاری و پیش‌فروش</option>
                <option>خرید ویلا یا زمین</option>
                <option>رهن و اجاره اداری/تجاری</option>
                <option>مشارکت در ساخت</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">محله اولویت‌دار</label>
            <select
              value={hood}
              onChange={(e) => setHood(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            >
              {SHIRAZ_NEIGHBORHOODS.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">توضیحات بیشتر</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="متراژ، تعداد خواب یا زمان مناسب تماس..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-navy-800 py-3.5 text-sm font-extrabold text-gold-300 shadow-md hover:bg-navy-700"
          >
            ارسال درخواست مشاوره
          </button>
        </form>
      )}
    </div>
  );
}
