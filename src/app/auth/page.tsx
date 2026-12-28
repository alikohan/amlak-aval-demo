"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Smartphone, KeyRound, Lock } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function AuthPage() {
  const router = useRouter();
  const { setRole, showToast } = useDemo();
  const [tab, setTab] = useState<"public" | "staff" | "admin">("public");
  const [otpSent, setOtpSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "public") {
      setRole("مالک");
      showToast("ورود با موبایل و کد پیامکی انجام شد.");
      router.push("/submit-listing");
    } else if (tab === "staff") {
      setRole("مشاور");
      showToast("ورود به پنل مشاور (با رمز عبور + پیامک) انجام شد.");
      router.push("/panel/consultant");
    } else {
      setRole("ادمین");
      showToast("ورود دومرحله‌ای ادمین با موفقیت تأیید شد.");
      router.push("/panel/admin");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-800 text-gold-400">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-extrabold text-navy-900">ورود به سامانه املاک اول</h1>
          <p className="mt-1 text-xs text-slate-500">
            محافظت‌شده با محدودیت تلاش ورود و پیامک (Rate Limiting)
          </p>
        </div>

        {/* Role Auth Mode Tabs */}
        <div className="mb-5 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setTab("public");
              setOtpSent(false);
            }}
            className={`rounded-lg py-2 ${tab === "public" ? "bg-navy-800 text-gold-300" : "text-slate-600"}`}
          >
            کاربر / مالک
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("staff");
              setOtpSent(false);
            }}
            className={`rounded-lg py-2 ${tab === "staff" ? "bg-navy-800 text-gold-300" : "text-slate-600"}`}
          >
            کارکنان / مشاور
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("admin");
              setOtpSent(false);
            }}
            className={`rounded-lg py-2 ${tab === "admin" ? "bg-navy-800 text-gold-300" : "text-slate-600"}`}
          >
            ادمین (2FA)
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-700">
              <Smartphone className="h-3.5 w-3.5 text-gold-600" />
              شماره موبایل
            </label>
            <input
              required
              type="tel"
              defaultValue="09173124480"
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
            />
          </div>

          {(tab === "staff" || tab === "admin") && (
            <div>
              <label className="mb-1 flex items-center gap-1 text-xs font-bold text-slate-700">
                <KeyRound className="h-3.5 w-3.5 text-gold-600" />
                رمز عبور
              </label>
              <input
                required
                type="password"
                defaultValue="••••••••"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
              />
            </div>
          )}

          {tab === "admin" && (
            <div className="rounded-xl border border-gold-300 bg-gold-50 p-3 text-xs text-navy-900">
              <div className="flex items-center gap-1.5 font-bold">
                <Lock className="h-4 w-4 text-gold-700" />
                ورود دومرحله‌ای الزامی ادمین (2FA)
              </div>
              <p className="mt-1 text-[11px] text-slate-600">
                علاوه بر رمز عبور، وارد کردن کد یک‌بارمصرف (پیامک یا Authenticator) الزامی است.
              </p>
            </div>
          )}

          {otpSent && (
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                کد تأیید پیامکی / دومرحله‌ای
              </label>
              <input
                required
                defaultValue="4829"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-center font-mono text-base tracking-widest"
              />
            </div>
          )}

          {!otpSent ? (
            <button
              type="button"
              onClick={() => {
                setOtpSent(true);
                showToast("کد تأیید پیامکی ارسال شد (محدودیت: ۳ بار در ۵ دقیقه).");
              }}
              className="w-full rounded-xl bg-navy-800 py-3 text-sm font-bold text-gold-300 hover:bg-navy-700"
            >
              دریافت کد تأیید
            </button>
          ) : (
            <button
              type="submit"
              className="w-full rounded-xl bg-navy-800 py-3 text-sm font-bold text-gold-300 hover:bg-navy-700"
            >
              تأیید و ورود به سامانه
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
