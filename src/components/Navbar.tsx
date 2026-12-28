"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  Menu,
  X,
  UserCheck,
  Shield,
  LayoutDashboard,
  Eye,
  EyeOff,
  Sparkles,
  LogIn,
} from "lucide-react";
import { useDemo, DemoRole } from "@/context/DemoContext";

const ROLE_TARGETS: { role: DemoRole; href: string; label: string }[] = [
  { role: "بازدیدکننده", href: "/", label: "سایت عمومی" },
  { role: "مالک", href: "/submit-listing", label: "پنل مالک" },
  { role: "مشاور", href: "/panel/consultant", label: "پنل مشاور" },
  { role: "مسئول ارجاع", href: "/panel/dispatch", label: "مسئول ارجاع" },
  { role: "مدیریت", href: "/panel/management", label: "داشبورد مدیریت" },
  { role: "ادمین", href: "/panel/admin", label: "پنل ادمین" },
];

const PUBLIC_NAV = [
  { href: "/listings", label: "جستجوی ملک" },
  { href: "/submit-listing", label: "ثبت آگهی مالک" },
  { href: "/consultants", label: "مشاوران" },
  { href: "/consultation", label: "درخواست مشاوره" },
  { href: "/club", label: "باشگاه VIP" },
  { href: "/magazine", label: "مجله املاک" },
  { href: "/careers", label: "همکاری با ما" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, showPrices, setShowPrices, showToast } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleRoleSwitch = (target: (typeof ROLE_TARGETS)[number]) => {
    setRole(target.role);
    router.push(target.href);
    showToast(`حالت نمایش به «${target.label}» تغییر یافت.`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Top Interactive Demo Role Bar */}
      <div className="bg-navy-900 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="ml-1 inline-flex items-center gap-1 font-semibold text-gold-400">
              <Sparkles className="h-3.5 w-3.5" />
              راهنمای دمو (تغییر نقش):
            </span>
            {ROLE_TARGETS.map((item) => {
              const active =
                (item.href === "/" && pathname === "/") ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleRoleSwitch(item)}
                  className={`rounded-md px-2.5 py-1 transition ${
                    active
                      ? "bg-gold-400 font-bold text-navy-900"
                      : "bg-navy-800 text-slate-200 hover:bg-navy-700"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <Link
              href="/panel/crm"
              className={`rounded-md px-2.5 py-1 transition ${
                pathname.startsWith("/panel/crm")
                  ? "bg-gold-400 font-bold text-navy-900"
                  : "bg-navy-800 text-slate-200 hover:bg-navy-700"
              }`}
            >
              CRM و قراردادها
            </Link>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => {
                setShowPrices(!showPrices);
                showToast(
                  !showPrices ? "نمایش قیمت‌ها در سایت فعال شد." : "نمایش قیمت‌ها در سایت مخفی شد."
                );
              }}
              className="inline-flex items-center gap-1 rounded-md border border-gold-400/40 bg-navy-800 px-2.5 py-1 text-[11px] text-gold-300 transition hover:bg-navy-700"
            >
              {showPrices ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {showPrices ? "قیمت‌ها: روشن" : "قیمت‌ها: خاموش"}
            </button>
            <span className="text-[11px] text-slate-400">نقش فعلی: {role}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-400 shadow-md">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-navy-900">
              املاک <span className="text-gold-600">اول</span>
            </div>
            <div className="text-[10px] text-slate-500">شیراز، خیابان قدوسی غربی</div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {PUBLIC_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-navy-50 font-bold text-navy-800"
                    : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/panel/consultant"
            className="hidden items-center gap-1.5 rounded-xl border border-navy-200 bg-navy-50 px-3.5 py-2 text-xs font-bold text-navy-800 transition hover:bg-navy-100 sm:inline-flex"
          >
            <LayoutDashboard className="h-4 w-4" />
            پنل‌های داخلی
          </Link>
          <Link
            href="/auth"
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy-800 px-4 py-2 text-xs font-bold text-gold-300 shadow-sm transition hover:bg-navy-700"
          >
            <LogIn className="h-4 w-4" />
            ورود / ثبت‌نام
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-navy-800 lg:hidden"
            aria-label="منو"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {PUBLIC_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-slate-100 pt-2">
              <Link
                href="/panel/consultant"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-50 py-2 text-xs font-bold text-navy-800"
              >
                <UserCheck className="h-4 w-4" />
                پنل مشاور
              </Link>
              <Link
                href="/panel/admin"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-navy-800 py-2 text-xs font-bold text-gold-300"
              >
                <Shield className="h-4 w-4" />
                پنل ادمین
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
