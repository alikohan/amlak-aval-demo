"use client";

import React, { useState } from "react";
import { Crown, Copy, Plane, Gift, Percent, Users } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { formatToman } from "@/data/mockData";

export default function ClubPage() {
  const { showToast } = useDemo();
  const [dealBillion, setDealBillion] = useState(15);
  const referralCode = "AVAL-VIP-4059";

  // Agency share commission example (0.5% total -> 50% agency share -> 20% VIP discount from agency share)
  const totalCommission = dealBillion * 1_000_000_000 * 0.005;
  const agencyShare = totalCommission * 0.5;
  const vipDiscount = agencyShare * 0.2;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      {/* Hero */}
      <div className="rounded-3xl bg-gradient-to-l from-navy-900 via-navy-800 to-navy-700 p-8 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/20 px-3.5 py-1 text-xs font-bold text-gold-300">
              <Crown className="h-4 w-4" />
              باشگاه مشتریان املاک اول
            </span>
            <h1 className="mt-3 text-2xl font-extrabold md:text-3xl">
              مزایای اختصاصی VIP، کد معرف و آفرهای گردشگری
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              تمامی تخفیف‌های کمیسیون صرفاً از «سهم بنگاه» کسر می‌شود تا سهم مشاوران حفظ گردد. قواعد امتیازدهی و آفرها توسط ادمین قابل تنظیم است.
            </p>
          </div>
          <div className="rounded-2xl border border-gold-400/40 bg-navy-900/70 p-4 text-center">
            <div className="text-xs text-slate-400">کد معرف اختصاصی شما</div>
            <div className="mt-1 font-mono text-xl font-extrabold text-gold-300">{referralCode}</div>
            <button
              type="button"
              onClick={() => showToast(`کد معرف ${referralCode} کپی شد.`)}
              className="mt-2 inline-flex items-center gap-1 rounded-lg bg-gold-400 px-3 py-1.5 text-xs font-bold text-navy-900"
            >
              <Copy className="h-3.5 w-3.5" />
              کپی کد معرف
            </button>
          </div>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Gift,
            title: "آفر مالکان جذب‌شده از سایت",
            desc: "مالکانی که فایل خود را از طریق وب‌سایت ثبت می‌کنند تا ۱۵٪ تخفیف از سهم بنگاه و عکاسی حرفه‌ای رایگان دریافت می‌کنند.",
          },
          {
            icon: Users,
            title: "کد معرف و تمدید قرارداد",
            desc: "با معرفی هر خریدار یا مالک جدید، و همچنین در تمدید قراردادهای اجاره، اعتبار نقدی باشگاه مشتریان برای شما ثبت می‌شود.",
          },
          {
            icon: Percent,
            title: "تخفیف کمیسیون از سهم بنگاه",
            desc: "قواعد تخفیف کاملاً قابل تنظیم توسط مدیریت بوده و مستقیماً در محاسبه‌گر قرارداد اعمال می‌شود.",
          },
        ].map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 text-navy-900">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-extrabold text-navy-900">{b.title}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">{b.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Interactive Commission Discount Calculator */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-extrabold text-navy-900">محاسبه‌گر تخفیف کمیسیون VIP (از سهم بنگاه)</h2>
        <div className="mt-4 grid items-center gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-bold text-slate-700">
              مبلغ معامله: <span className="text-navy-900">{dealBillion} میلیارد تومان</span>
            </label>
            <input
              type="range"
              min={3}
              max={60}
              value={dealBillion}
              onChange={(e) => setDealBillion(Number(e.target.value))}
              className="w-full accent-navy-800"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-4 text-center text-xs">
            <div>
              <div className="text-slate-500">سهم بنگاه (پیش از تخفیف)</div>
              <div className="mt-1 text-base font-extrabold text-navy-900">{formatToman(agencyShare)}</div>
            </div>
            <div className="border-r border-slate-200">
              <div className="text-slate-500">تخفیف VIP (۲۰٪ از سهم بنگاه)</div>
              <div className="mt-1 text-base font-extrabold text-emerald-700">
                {formatToman(vipDiscount)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VIP Tourism Offers */}
      <div>
        <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-navy-900">
          <Plane className="h-5 w-5 text-gold-600" />
          آفرهای گردشگری ویژه اعضای VIP
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "اقامت ۲ شب هتل ۵ ستاره کیش",
              tag: "ویژه معاملات بالای ۲۰ میلیارد",
              desc: "همراه با ترانسفر فرودگاهی اختصاصی و تخفیف تفریحات دریایی برای اعضای سطح طلایی.",
            },
            {
              title: "تور بوم‌گردی و اقامتگاه لوکس قلات",
              tag: "ویژه معرفی ۲ مشتری موفق",
              desc: "پکیج آخر هفته خانوادگی در اقامتگاه‌های منتخب اطراف شیراز با پذیرایی کامل.",
            },
            {
              title: "تخفیف ویژه پرواز و هتل استانبول / دبی",
              tag: "همکاری اختصاصی آژانس همکار",
              desc: "کد تخفیف اختصاصی اعضای باشگاه مشتریان املاک اول برای سفرهای خارجی.",
            },
          ].map((offer) => (
            <div
              key={offer.title}
              className="flex flex-col justify-between rounded-2xl border border-gold-300/70 bg-gradient-to-b from-gold-50 to-white p-5 shadow-sm"
            >
              <div>
                <span className="rounded-md bg-navy-800 px-2.5 py-1 text-[11px] font-bold text-gold-300">
                  {offer.tag}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-navy-900">{offer.title}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">{offer.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => showToast(`درخواست استفاده از «${offer.title}» ثبت شد.`)}
                className="mt-4 w-full rounded-xl border border-navy-800 py-2 text-xs font-bold text-navy-800 hover:bg-navy-800 hover:text-gold-300"
              >
                درخواست دریافت آفر
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
