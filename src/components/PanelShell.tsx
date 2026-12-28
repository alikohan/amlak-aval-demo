"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  GitPullRequest,
  FileSpreadsheet,
  BarChart3,
  ShieldAlert,
  Home,
} from "lucide-react";

const PANEL_LINKS = [
  { href: "/panel/consultant", label: "پنل مشاور و فایل‌های خصوصی", icon: Briefcase },
  { href: "/panel/dispatch", label: "مسئول ارجاع درخواست‌ها", icon: GitPullRequest },
  { href: "/panel/crm", label: "CRM و بایگانی قراردادها", icon: FileSpreadsheet },
  { href: "/panel/management", label: "داشبورد مدیریتی", icon: BarChart3 },
  { href: "/panel/admin", label: "پنل ادمین، تأیید و CMS", icon: ShieldAlert },
];

export default function PanelShell({
  title,
  subtitle,
  badge,
  children,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-28">
          <div className="mb-4 border-b border-slate-100 pb-3">
            <div className="text-xs font-semibold text-gold-600">سامانه داخلی املاک اول</div>
            <div className="text-base font-extrabold text-navy-900">میز کار و مدیریت</div>
          </div>

          <nav className="space-y-1">
            {PANEL_LINKS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                    active
                      ? "bg-navy-800 text-gold-300 shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-slate-100 pt-3">
            <Link
              href="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-navy-800"
            >
              <Home className="h-4 w-4" />
              بازگشت به سایت عمومی
            </Link>
          </div>
        </aside>

        {/* Main Panel Content */}
        <main className="min-w-0 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-l from-navy-900 via-navy-800 to-navy-700 p-6 text-white shadow-md">
            <div>
              <h1 className="text-xl font-extrabold md:text-2xl">{title}</h1>
              <p className="mt-1 text-xs text-slate-300 md:text-sm">{subtitle}</p>
            </div>
            {badge && (
              <span className="rounded-xl border border-gold-400/40 bg-navy-900/70 px-3.5 py-1.5 text-xs font-bold text-gold-300">
                {badge}
              </span>
            )}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
