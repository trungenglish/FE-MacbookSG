import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: { default: "MacbookSG | Công nghệ cho nhịp sống của bạn", template: "%s | MacbookSG" },
  description: "Khám phá MacBook, iPhone và thiết bị công nghệ tại MacbookSG. Giá tốt, tư vấn rõ ràng và dịch vụ tận tâm.",
  applicationName: "MacbookSG"
};
export const viewport: Viewport = { themeColor: "#f7f7f5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>;
}
