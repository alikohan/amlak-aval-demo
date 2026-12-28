import type { Metadata } from "next";
import "./globals.css";
import { DemoProvider } from "@/context/DemoContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "املاک اول شیراز | سامانه هوشمند آگهی، جستجو و مدیریت املاک",
  description:
    "وب‌اپلیکیشن املاک اول — شیراز، خیابان قدوسی غربی. جستجوی هوشمند ملک، پنل اختصاصی مشاوران، CRM و باشگاه مشتریان VIP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex min-h-screen flex-col">
        <DemoProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </DemoProvider>
      </body>
    </html>
  );
}
