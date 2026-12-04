import type { Metadata } from "next";

import { LocaleProvider } from "@/components/locale-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hudsonwilsonliving.com"),
  title: {
    default: "Hudson Wilson Living | Home and lifestyle collection",
    template: "%s | Hudson Wilson Living",
  },
  description:
    "A home and lifestyle catalogue of storage, outdoor living, furniture, lighting and small appliances, with English and Chinese descriptions.",
  applicationName: "Hudson Wilson Living",
  authors: [{ name: "Hudson Wilson Living" }],
  openGraph: {
    type: "website",
    siteName: "Hudson Wilson Living",
    title: "Hudson Wilson Living | Home and lifestyle collection",
    description:
      "Thirty-nine objects in five collections, described in English and Chinese.",
    url: "https://hudsonwilsonliving.com",
  },
  alternates: {
    canonical: "/",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * 渲染全站根布局，挂载字体、语言状态、导航与页脚。
 *
 * @param children 页面内容。
 * @returns 站点根布局。
 */
export default function RootLayout({
  children,
}: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=sentient@300,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LocaleProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LocaleProvider>
      </body>
    </html>
  );
}
