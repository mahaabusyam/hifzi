import type { Metadata, Viewport } from "next";
import { Tajawal, Amiri_Quran } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import StoreHydrator from "@/components/StoreHydrator";
import ProfileDialog from "@/components/ProfileDialog";
import { SerwistProvider } from "./serwist";
import OfflineStatus from "@/components/pwa/OfflineStatus";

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
  applicationName: "حفظي",
  appleWebApp: { capable: true, title: "حفظي", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#14422D",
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
          <SerwistProvider
          swUrl="/sw.js"
          disable={process.env.NODE_ENV === "development"}
          reloadOnOnline={false}
          options={{ type: "classic" }}
        >
          <StoreHydrator />
          <Header />
          {children}
          <ProfileDialog />
          <OfflineStatus />
        </SerwistProvider>
      </body>
    </html>
  );
}