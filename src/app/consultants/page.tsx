"use client";

import React from "react";
import Link from "next/link";
import { BadgeCheck, Building2, CheckCircle2, ArrowLeft } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function ConsultantsPage() {
  const { consultants } = useDemo();
  const visible = consultants.filter((c) => c.publicVisible);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-gold-600">کارشناسان املاک اول</span>
        <h1 className="mt-1 text-2xl font-extrabold text-navy-900">تیم مشاوران تخصصی شیراز</h1>
        <p className="mt-1 text-xs text-slate-600">
          تمامی کارشناسان احراز هویت‌شده هستند. نمایش پروفایل هر مشاور توسط ادمین قابل تنظیم و مخفی‌سازی است.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((c) => (
          <div
            key={c.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-gold-400 hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${c.avatarBg} text-xl font-extrabold text-gold-200`}
              >
                {c.initials}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-extrabold text-navy-900">{c.name}</h2>
                  {c.verified && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      احراز هویت‌شده
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-gold-700">{c.roleTitle}</div>
                <p className="mt-2 text-xs text-slate-600">تخصص: {c.specialty}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {c.neighborhoods.map((h) => (
                    <span key={h} className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3 text-center text-xs">
              <div className="flex items-center justify-center gap-2">
                <Building2 className="h-4 w-4 text-navy-700" />
                <span>
                  <strong className="text-navy-900">{c.activeFiles}</strong> فایل فعال
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 border-r border-slate-200">
                <CheckCircle2 className="h-4 w-4 text-gold-600" />
                <span>
                  <strong className="text-navy-900">{c.dealsLast6Months}</strong> معامله ۶ ماه اخیر
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="rounded-lg bg-navy-50 px-2.5 py-1 text-[11px] font-bold text-navy-800">
                کارشناس املاک اول
              </span>
              <Link
                href={`/consultants/${c.id}`}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-navy-800 hover:text-gold-600"
              >
                مشاهده پروفایل و آگهی‌ها
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
