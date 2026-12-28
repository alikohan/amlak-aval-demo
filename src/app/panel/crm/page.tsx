"use client";

import React, { useState } from "react";
import { FileText, BellRing, Paperclip, Info, Plus } from "lucide-react";
import PanelShell from "@/components/PanelShell";
import { useDemo } from "@/context/DemoContext";
import { CRMLead, formatToman } from "@/data/mockData";

const VALID_STATUSES: CRMLead["status"][] = ["فعال", "معامله شده", "منصرف"];

export default function CrmContractsPage() {
  const { leads, setLeads, contracts, setContracts, consultants, showToast } = useDemo();
  const [section, setSection] = useState<"crm" | "contracts">("crm");
  const [newContractOpen, setNewContractOpen] = useState(false);

  // Quick new contract state
  const [buyer, setBuyer] = useState("");
  const [seller, setSeller] = useState("");
  const [propTitle, setPropTitle] = useState("");
  const [transactedBillion, setTransactedBillion] = useState("15");

  const updateLeadStatus = (id: string, status: CRMLead["status"]) => {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    showToast(`وضعیت مشتری ${id} به «${status}» تغییر یافت.`);
  };

  const handleAddContract = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(transactedBillion) * 1_000_000_000;
    setContracts((prev) => [
      {
        id: `CTR-1405-${Math.floor(100 + Math.random() * 89)}`,
        trackingCode: `IR-711405${Math.floor(100000 + Math.random() * 899999)}`,
        propertyId: "AML-1405-1001",
        propertyTitle: propTitle || "آپارتمان ۱۸۵ متری قدوسی غربی",
        dealType: "فروش",
        buyerOrTenant: buyer || "خریدار جدید",
        sellerOrLandlord: seller || "فروشنده",
        listingPrice: amount + 500_000_000,
        transactedPrice: amount,
        date: "۱۴۰۵/۰۹/۲۷",
        consultants: [{ consultantId: "c-1", name: "امیرحسین رضایی", sharePercent: 100 }],
        totalCommission: amount * 0.01,
        paymentStatus: "در انتظار پرداخت",
        hasAttachment: true,
      },
      ...prev,
    ]);
    setNewContractOpen(false);
    setBuyer("");
    setSeller("");
    setPropTitle("");
    showToast("قرارداد جدید با محاسبه خودکار پورسانت در بایگانی داخلی ثبت شد.");
  };

  return (
    <PanelShell
      title="سیستم CRM و بایگانی قراردادها"
      subtitle="مدیریت مشتریان حضوری و آنلاین (فقط ۳ وضعیت) و ثبت قرارداد با محاسبه پورسانت مشترک"
      badge="بایگانی داخلی املاک اول"
    >
      {/* Mandatory Legal Notice */}
      <div className="flex items-center gap-2.5 rounded-2xl border border-navy-200 bg-navy-50 px-4 py-3 text-xs text-navy-900">
        <Info className="h-4 w-4 shrink-0 text-navy-700" />
        <span>
          <strong>توجه:</strong> این سامانه صرفاً <strong>بایگانی داخلی املاک اول</strong> است و جایگزین سامانه‌های رسمی ثبت معاملات املاک (کاتب / خودنویس) نیست.
        </span>
      </div>

      {/* Section Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSection("crm")}
            className={`rounded-xl px-4 py-2.5 text-xs font-bold ${
              section === "crm"
                ? "bg-navy-800 text-gold-300"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            مشتریان CRM ({leads.length})
          </button>
          <button
            type="button"
            onClick={() => setSection("contracts")}
            className={`rounded-xl px-4 py-2.5 text-xs font-bold ${
              section === "contracts"
                ? "bg-navy-800 text-gold-300"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            قراردادها و پورسانت ({contracts.length})
          </button>
        </div>

        {section === "contracts" && (
          <button
            type="button"
            onClick={() => setNewContractOpen(!newContractOpen)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-4 py-2.5 text-xs font-extrabold text-navy-900 hover:bg-gold-300"
          >
            <Plus className="h-4 w-4" />
            ثبت قرارداد جدید
          </button>
        )}
      </div>

      {section === "crm" ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3.5">مشتری</th>
                  <th className="p-3.5">منبع</th>
                  <th className="p-3.5">بودجه و هدف</th>
                  <th className="p-3.5">مشاور مسئول</th>
                  <th className="p-3.5">وضعیت (فقط ۳ حالت)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((l) => {
                  const c = consultants.find((x) => x.id === l.assignedConsultantId);
                  return (
                    <tr key={l.id}>
                      <td className="p-3.5">
                        <div className="font-bold text-navy-900">{l.name}</div>
                        <div className="text-[11px] text-slate-500">{l.phone}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="rounded-md bg-slate-100 px-2 py-1 font-semibold text-navy-800">
                          {l.source}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="font-semibold text-navy-900">{l.budget}</div>
                        <div className="text-[11px] text-slate-500">{l.goal}</div>
                      </td>
                      <td className="p-3.5 font-semibold text-slate-700">
                        {c ? c.name : "در انتظار ارجاع"}
                      </td>
                      <td className="p-3.5">
                        <div className="flex gap-1">
                          {VALID_STATUSES.map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => updateLeadStatus(l.id, st)}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                                l.status === st
                                  ? st === "فعال"
                                    ? "bg-navy-800 text-gold-300"
                                    : st === "معامله شده"
                                    ? "bg-emerald-600 text-white"
                                    : "bg-crimson-700 text-white"
                                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Lease End Reminder Banner */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <div className="flex items-center gap-2 font-bold">
              <BellRing className="h-4 w-4 text-amber-700" />
              یادآور پایان قرارداد اجاره: قرارداد CTR-1405-084 (قدوسی غربی) در تاریخ ۱۴۰۵/۱۰/۱۵ به پایان می‌رسد.
            </div>
            <button
              type="button"
              onClick={() => showToast("پیامک یادآور تمدید برای مالک و مستأجر زمان‌بندی شد.")}
              className="rounded-lg bg-amber-700 px-3 py-1.5 text-[11px] font-bold text-white"
            >
              ارسال یادآور تمدید
            </button>
          </div>

          {/* Add Contract Form */}
          {newContractOpen && (
            <form
              onSubmit={handleAddContract}
              className="grid gap-3 rounded-2xl border border-gold-300 bg-gold-50/50 p-5 sm:grid-cols-2"
            >
              <input
                required
                value={propTitle}
                onChange={(e) => setPropTitle(e.target.value)}
                placeholder="عنوان ملک"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                required
                value={transactedBillion}
                onChange={(e) => setTransactedBillion(e.target.value)}
                type="number"
                placeholder="قیمت معامله‌شده (میلیارد تومان)"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                required
                value={buyer}
                onChange={(e) => setBuyer(e.target.value)}
                placeholder="خریدار / مستأجر"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                required
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
                placeholder="فروشنده / موجر"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="sm:col-span-2 rounded-xl bg-navy-800 py-2.5 text-xs font-bold text-gold-300"
              >
                ثبت در بایگانی قراردادها
              </button>
            </form>
          )}

          {/* Contracts List */}
          {contracts.map((ctr) => (
            <div
              key={ctr.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gold-600" />
                  <span className="font-mono text-xs font-extrabold text-navy-900">{ctr.id}</span>
                  <span className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-bold text-navy-800">
                    {ctr.dealType}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    کد رهگیری: {ctr.trackingCode}
                  </span>
                </div>
                <span
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                    ctr.paymentStatus === "تسویه‌شده"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {ctr.paymentStatus}
                </span>
              </div>

              <div className="mt-3 grid gap-4 text-xs md:grid-cols-3">
                <div>
                  <div className="font-extrabold text-navy-900">{ctr.propertyTitle}</div>
                  <div className="mt-1 text-slate-600">
                    طرفین: {ctr.sellerOrLandlord} ← {ctr.buyerOrTenant}
                  </div>
                  <div className="mt-0.5 text-slate-500">تاریخ عقد: {ctr.date}</div>
                </div>
                <div>
                  <div className="text-slate-500">
                    قیمت آگهی: <span className="line-through">{formatToman(ctr.listingPrice)}</span>
                  </div>
                  <div className="mt-0.5 font-extrabold text-emerald-700">
                    قیمت معامله‌شده: {formatToman(ctr.transactedPrice)}
                  </div>
                  <div className="mt-0.5 text-navy-800">
                    کل کمیسیون: <strong>{formatToman(ctr.totalCommission)}</strong>
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-700">تسهیم پورسانت مشاوران:</div>
                  <div className="mt-1 space-y-1">
                    {ctr.consultants.map((c) => (
                      <div key={c.consultantId} className="flex justify-between text-[11px]">
                        <span>
                          {c.name} ({c.sharePercent}٪)
                        </span>
                        <span className="font-bold text-navy-900">
                          {formatToman((ctr.totalCommission * 0.45 * c.sharePercent) / 100)}
                        </span>
                      </div>
                    ))}
                  </div>
                  {ctr.hasAttachment && (
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-navy-700">
                      <Paperclip className="h-3.5 w-3.5" />
                      پیوست اسکن قرارداد موجود است
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PanelShell>
  );
}
