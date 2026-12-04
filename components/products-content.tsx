"use client";

import { ProductCatalog } from "@/components/product-catalog";
import { useLocale } from "@/components/locale-provider";
import { productsCopy, siteConfig } from "@/data/site";
import { getLocalizedText } from "@/lib/locale";

/**
 * 渲染产品目录页面，包含页面标题、筛选与产品网格。
 *
 * @returns 产品目录页面内容。
 */
export function ProductsContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header className="page-head">
        <div className="container page-head-grid">
          <h1>{getLocalizedText(productsCopy.title, locale)}</h1>
          <p className="lead">{getLocalizedText(productsCopy.lede, locale)}</p>
        </div>
      </header>

      <section className="catalog section" aria-label="Product catalogue">
        <div className="container">
          <ProductCatalog />
        </div>
      </section>

      <section className="close-band">
        <div className="container close-grid">
          <div>
            <h2>{getLocalizedText(productsCopy.closeTitle, locale)}</h2>
            <p>{getLocalizedText(productsCopy.closeLede, locale)}</p>
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
