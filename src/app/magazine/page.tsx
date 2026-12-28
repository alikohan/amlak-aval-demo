"use client";

import React, { useState } from "react";
import { BookOpen, Clock } from "lucide-react";
import { ARTICLES, Article } from "@/data/mockData";

export default function MagazinePage() {
  const [selected, setSelected] = useState<Article>(ARTICLES[0]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold text-gold-600">مجله املاک و محتوای آموزشی</span>
        <h1 className="mt-1 text-2xl font-extrabold text-navy-900">تحلیل بازار شیراز و راهنمای معاملات</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-3">
          {ARTICLES.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setSelected(art)}
              className={`w-full rounded-2xl border p-4 text-right transition ${
                selected.id === art.id
                  ? "border-navy-800 bg-navy-50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-gold-400"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-bold text-gold-700">{art.category}</span>
                <span>{art.date}</span>
              </div>
              <div className="mt-1.5 text-sm font-extrabold text-navy-900">{art.title}</div>
            </button>
          ))}
        </div>

        <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="rounded-lg bg-navy-800 px-3 py-1 font-bold text-gold-300">
              {selected.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {selected.readTime}
            </span>
            <span>تاریخ انتشار: {selected.date}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-navy-900">{selected.title}</h2>
          <p className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm font-medium leading-7 text-slate-700">
            {selected.excerpt}
          </p>
          <p className="mt-5 text-sm leading-8 text-slate-700">{selected.content}</p>
          <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <BookOpen className="h-4 w-4 text-gold-600" />
            تحریریه تخصصی املاک اول — قابل مدیریت از طریق CMS بدون نیاز به برنامه‌نویس
          </div>
        </article>
      </div>
    </div>
  );
}
