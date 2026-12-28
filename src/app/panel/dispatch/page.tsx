"use client";

import React from "react";
import { UserPlus, CheckCircle2, Clock } from "lucide-react";
import PanelShell from "@/components/PanelShell";
import { useDemo } from "@/context/DemoContext";

export default function DispatchPanelPage() {
  const { leads, setLeads, consultants, showToast } = useDemo();

  const assignConsultant = (leadId: string, consultantId: string) => {
    const c = consultants.find((x) => x.id === consultantId);
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, assignedConsultantId: consultantId } : l))
    );
    showToast(`درخواست ${leadId} به ${c?.name} ارجاع داده شد.`);
  };

  const unassignedCount = leads.filter((l) => !l.assignedConsultantId).length;

  return (
    <PanelShell
      title="پنل مسئول ارجاع درخواست‌ها"
      subtitle="دریافت فرم‌های مشاوره، درخواست‌های تماس و ارجاع هوشمند به مشاورین تخصصی هر محله"
      badge={`${unassignedCount} درخواست در انتظار ارجاع`}
    >
      <div className="space-y-4">
        {leads.map((lead) => {
          const assigned = consultants.find((c) => c.id === lead.assignedConsultantId);
          return (
            <div
              key={lead.id}
              className={`rounded-2xl border bg-white p-5 shadow-sm ${
                !assigned ? "border-gold-400 ring-1 ring-gold-300" : "border-slate-200"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-navy-800">{lead.id}</span>
                    <h3 className="text-sm font-extrabold text-navy-900">{lead.name}</h3>
                    <span className="text-xs text-slate-500">({lead.phone})</span>
                    <span className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-bold text-navy-800">
                      منبع: {lead.source}
                    </span>
                  </div>
                  <div className="text-xs text-slate-700">
                    <strong>هدف:</strong> {lead.goal} · <strong>بودجه:</strong> {lead.budget}
                  </div>
                  <div className="text-[11px] text-slate-400">زمان ثبت: {lead.createdAt}</div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {assigned ? (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      ارجاع به: {assigned.name}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
                      <Clock className="h-4 w-4" />
                      در انتظار ارجاع
                    </span>
                  )}

                  <div className="flex items-center gap-1.5">
                    <UserPlus className="h-4 w-4 text-navy-700" />
                    <select
                      value={lead.assignedConsultantId || ""}
                      onChange={(e) => assignConsultant(lead.id, e.target.value)}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-navy-900"
                    >
                      <option value="" disabled>
                        انتخاب مشاور برای ارجاع...
                      </option>
                      {consultants.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.neighborhoods.slice(0, 2).join("، ")})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </PanelShell>
  );
}
