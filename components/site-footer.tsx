"use client";

import Link from "next/link";

import { useLocale } from "@/components/locale-provider";
import { categories } from "@/data/products";
import { footerCopy, navigationItems, siteConfig } from "@/data/site";
import { getLocalizedText } from "@/lib/locale";

/**
 * 渲染站点页脚，采用大字标压在链接列之上的 mast 结构。
 *
 * @returns 官网页脚组件。
 */
export function SiteFooter(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <footer className="site-footer">
      <div className="container footer-mast">
        <p className="footer-wordmark">
          {siteConfig.name}
        </p>
        <p className="footer-tagline">
          {getLocalizedText(footerCopy.tagline, locale)}
        </p>

        <div className="footer-columns">
          <div className="footer-column">
            <p className="footer-heading">
              {getLocalizedText(footerCopy.collectionHeading, locale)}
            </p>
            {categories.map((category) => (
              <Link key={category.id} href={`/products#${category.id}`} prefetch={false}>
                {getLocalizedText(category.name, locale)}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <p className="footer-heading">
              {getLocalizedText(footerCopy.houseHeading, locale)}
            </p>
            {navigationItems.map((item) => (
              <Link key={`footer-${item.href}`} href={item.href} prefetch={false}>
                {getLocalizedText(item.label, locale)}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <p className="footer-heading">
              {getLocalizedText(footerCopy.contactHeading, locale)}
            </p>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <p>{siteConfig.domain}</p>
            <address className="footer-address">
              {getLocalizedText(siteConfig.address, locale)}
            </address>
          </div>
        </div>
      </div>

      <div className="container footer-legal">
        <p>{getLocalizedText(footerCopy.legal, locale)}</p>
        <p>{siteConfig.domain}</p>
      </div>
    </footer>
  );
}
