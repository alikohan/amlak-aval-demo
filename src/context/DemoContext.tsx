"use client";

import React, { createContext, useContext, useState } from "react";
import {
  INITIAL_LISTINGS,
  INITIAL_CRM_LEADS,
  INITIAL_CONTRACTS,
  CONSULTANTS,
  PropertyListing,
  CRMLead,
  ContractRecord,
  Consultant,
} from "@/data/mockData";

export type DemoRole =
  | "بازدیدکننده"
  | "مالک"
  | "مشاور"
  | "مسئول ارجاع"
  | "مدیریت"
  | "ادمین";

interface DemoContextType {
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  showPrices: boolean;
  setShowPrices: (v: boolean) => void;
  heroTitle: string;
  setHeroTitle: (v: string) => void;
  heroSubtitle: string;
  setHeroSubtitle: (v: string) => void;
  savedIds: string[];
  toggleSaved: (id: string) => void;
  listings: PropertyListing[];
  setListings: React.Dispatch<React.SetStateAction<PropertyListing[]>>;
  leads: CRMLead[];
  setLeads: React.Dispatch<React.SetStateAction<CRMLead[]>>;
  contracts: ContractRecord[];
  setContracts: React.Dispatch<React.SetStateAction<ContractRecord[]>>;
  consultants: Consultant[];
  setConsultants: React.Dispatch<React.SetStateAction<Consultant[]>>;
  toast: string | null;
  showToast: (msg: string) => void;
}

const DemoContext = createContext<DemoContextType | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<DemoRole>("بازدیدکننده");
  const [showPrices, setShowPrices] = useState(true);
  const [heroTitle, setHeroTitle] = useState("خانه رویایی خود را در شیراز هوشمندانه پیدا کنید");
  const [heroSubtitle, setHeroSubtitle] = useState(
    "سامانه جامع آگهی، جستجوی هوشمند، مشاوره تخصصی و باشگاه مشتریان املاک اول — خیابان قدوسی غربی"
  );
  const [savedIds, setSavedIds] = useState<string[]>(["AML-1405-1001"]);
  const [listings, setListings] = useState<PropertyListing[]>(INITIAL_LISTINGS);
  const [leads, setLeads] = useState<CRMLead[]>(INITIAL_CRM_LEADS);
  const [contracts, setContracts] = useState<ContractRecord[]>(INITIAL_CONTRACTS);
  const [consultants, setConsultants] = useState<Consultant[]>(CONSULTANTS);
  const [toast, setToast] = useState<string | null>(null);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "از لیست علاقه‌مندی‌ها حذف شد." : "در لیست علاقه‌مندی‌ها ذخیره شد.");
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  return (
    <DemoContext.Provider
      value={{
        role,
        setRole,
        showPrices,
        setShowPrices,
        heroTitle,
        setHeroTitle,
        heroSubtitle,
        setHeroSubtitle,
        savedIds,
        toggleSaved,
        listings,
        setListings,
        leads,
        setLeads,
        contracts,
        setContracts,
        consultants,
        setConsultants,
        toast,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-xl border border-gold-400/40 bg-navy-800 px-4 py-3 text-sm text-white shadow-2xl">
          <span className="h-2.5 w-2.5 rounded-full bg-gold-400" />
          <span>{toast}</span>
        </div>
      )}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}
