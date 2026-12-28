import React from "react";
import Link from "next/link";
import { Building2, MapPin, Phone, Smartphone, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gold-400/30 bg-navy-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-400 ring-1 ring-gold-400/40">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-white">
                املاک <span className="text-gold-400">اول</span>
              </div>
              <div className="text-[11px] text-slate-400">amlakaval.com | avalrealestate.ir</div>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            سامانه هوشمند آگهی، جستجوی ملک، مشاوره تخصصی و مدیریت معاملات املاک اول در شیراز. میزبانی داخلی و منطبق با الزامات قانونی آگهی ملک.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold text-gold-400">دسترسی سریع</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/listings" className="hover:text-white">جستجوی پیشرفته و نقشه</Link></li>
            <li><Link href="/submit-listing" className="hover:text-white">ثبت رایگان آگهی توسط مالک</Link></li>
            <li><Link href="/consultation" className="hover:text-white">فرم درخواست مشاوره تخصصی</Link></li>
            <li><Link href="/club" className="hover:text-white">باشگاه مشتریان و آفرهای VIP</Link></li>
            <li><Link href="/magazine" className="hover:text-white">مجله املاک و راهنمای حقوقی</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold text-gold-400">پنل‌های سامانه</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/panel/consultant" className="hover:text-white">پنل اختصاصی مشاوران (با گاوصندوق خصوصی)</Link></li>
            <li><Link href="/panel/dispatch" className="hover:text-white">پنل مسئول ارجاع درخواست‌ها</Link></li>
            <li><Link href="/panel/crm" className="hover:text-white">سیستم CRM و بایگانی قراردادها</Link></li>
            <li><Link href="/panel/management" className="hover:text-white">داشبورد مدیریتی و گزارش‌ها</Link></li>
            <li><Link href="/panel/admin" className="hover:text-white">پنل مدیریت کل (ادمین و CMS)</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-xs">
          <h4 className="text-sm font-bold text-gold-400">دفتر مرکزی</h4>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <span>شیراز، خیابان قدوسی غربی، ساختمان املاک اول</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-gold-400" />
            <span dir="ltr">071-3630-1000</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="inline-flex items-center gap-1 rounded-lg border border-gold-400/30 bg-navy-800 px-2.5 py-1.5 text-[11px] text-gold-300">
              <Smartphone className="h-3.5 w-3.5" />
              قابل نصب (PWA)
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-navy-800 px-2.5 py-1.5 text-[11px] text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              نماد اعتماد و مجوز اتحادیه
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800 py-4 text-center text-[11px] text-slate-500">
        © ۱۴۰۵ تمامی حقوق برای وب‌اپلیکیشن املاک اول محفوظ است. (نسخه دموی رابط کاربری)
      </div>
    </footer>
  );
}
