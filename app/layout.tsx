import type { Metadata } from "next";
import { Tajawal, Amiri_Quran } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import StoreHydrator from "@/components/StoreHydrator";
import ProfileDialog from "@/components/ProfileDialog";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

const amiriQuran = Amiri_Quran({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-amiri-quran",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "حفظي", template: "%s | حفظي" },
  description: "متابعة حفظ القرآن الكريم ومراجعته اليومية",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${amiriQuran.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
  <StoreHydrator />
<Header />
{children}
<ProfileDialog />
</body>
    </html>
  );
}