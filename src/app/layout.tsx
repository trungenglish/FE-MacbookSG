import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: {
    default: "MINOVA | Technology for What's Next",
    template: "%s | MINOVA"
  },
  description: "Khám phá laptop Apple, laptop Windows, màn hình và phụ kiện công nghệ tại MINOVA. Tư vấn chọn thiết bị phù hợp với nhu cầu.",
  applicationName: "MINOVA"
};

export const viewport: Viewport = {
  themeColor: "#141416",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
