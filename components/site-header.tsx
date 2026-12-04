"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useLocale } from "@/components/locale-provider";
import { navigationItems, siteConfig } from "@/data/site";
import { getLocalizedText } from "@/lib/locale";

/**
 * 渲染站点顶部导航，采用左字标、右文字链接的安静栏式结构。
 *
 * @returns 官网头部组件。
 */
export function SiteHeader(): React.JSX.Element {
  const pathname = usePathname();
  const { locale, setLocale } = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container masthead-top">
        <span className="masthead-spacer" aria-hidden="true" />
        <Link href="/" className="wordmark" prefetch={false} aria-label="Hudson Wilson Living home">
          Hudson Wilson Living
        </Link>

        <div className="nav-tools">
          <button
            type="button"
            className="language-button"
            onClick={() => setLocale(locale === "en" ? "zh" : "en")}
            aria-label={
              locale === "en" ? "Switch to Chinese" : "Switch to English"
            }
          >
            {locale === "en" ? (
              <span lang="zh-CN">中文</span>
            ) : (
              <span lang="en">English</span>
            )}
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={locale === "en" ? "Open menu" : "打开菜单"}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              aria-hidden="true"
              focusable="false"
            >
              {isMenuOpen ? (
                <path
                  d="M4 4l12 12M16 4L4 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              ) : (
                <path
                  d="M3 5h14M3 10h14M3 15h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav className="container masthead-nav" aria-label="Primary">
        {navigationItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className={isActive ? "nav-link is-active" : "nav-link"}
              aria-current={isActive ? "page" : undefined}
            >
              {getLocalizedText(item.label, locale)}
            </Link>
          );
        })}
      </nav>

      {isMenuOpen ? (
        <nav
          id="mobile-navigation"
          className="mobile-navigation"
          aria-label="Mobile"
        >
          {navigationItems.map((item) => (
            <Link key={`mobile-${item.href}`} href={item.href} prefetch={false}>
              {getLocalizedText(item.label, locale)}
            </Link>
          ))}
          <a href={`mailto:${siteConfig.email}`} className="mobile-email">
            {siteConfig.email}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
