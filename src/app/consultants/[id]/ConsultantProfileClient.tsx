"use client";

import React from "react";
import Link from "next/link";
import { BadgeCheck, ArrowRight, PhoneCall } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import PropertyCard from "@/components/PropertyCard";

export default function ConsultantProfileClient({ id }: { id: string }) {
  const { consultants, listings } = useDemo();
  const consultant = consultants.find((c) => c.id === id) ?? consultants[0];
  const consultantListings = listings.filter(
    (l) => l.consultantId === consultant.id && l.status !== "در انتظار تأیید"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Link
        href="/consultants"
        className="mb-5 inline-flex items-center gap-1 text-xs font-bold text-navy-800 hover:text-gold-600"
      >
        <ArrowRight className="h-4 w-4" />
        بازگشت به لیست مشاوران
      </Link>

      <div className="rounded-3xl bg-gradient-to-l from-navy-900 via-navy-800 to-navy-700 p-8 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${consultant.avatarBg} text-2xl font-extrabold text-gold-200 ring-2 ring-gold-400/50`}
            >
              {consultant.initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold">{consultant.name}</h1>
                <BadgeCheck className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="mt-1 text-sm text-gold-300">{consultant.roleTitle}</div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {consultant.neighborhoods.map((h) => (
                  <span key={h} className="rounded-lg bg-white/10 px-2.5 py-0.5 text-xs">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 text-center">
            <div className="rounded-2xl bg-white/10 px-5 py-3">
              <div className="text-2xl font-extrabold text-gold-300">{consultant.activeFiles}</div>
              <div className="text-xs text-slate-300">فایل فعال</div>
            </div>
            <div className="rounded-2xl bg-white/10 px-5 py-3">
              <div className="text-2xl font-extrabold text-gold-300">
                {consultant.dealsLast6Months}
              </div>
              <div className="text-xs text-slate-300">معامله ۶ ماه اخیر</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-navy-900">
          فایل‌های فعال {consultant.name} ({consultantListings.length})
        </h2>
        <Link
          href="/consultation"
          className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 px-4 py-2 text-xs font-bold text-gold-300"
        >
          <PhoneCall className="h-4 w-4" />
          درخواست مشاوره
        </Link>
      </div>

      <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {consultantListings.map((item) => (
          <PropertyCard key={item.id} listing={item} />
        ))}
      </div>
    </div>
  );
}
