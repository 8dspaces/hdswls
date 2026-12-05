"use client";

import { ProductCatalog } from "@/components/product-catalog";
import { useLocale } from "@/components/locale-provider";
import { pageHeadImages, productsCopy, siteConfig } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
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
        <div className="page-head-media" aria-hidden="true">
          <img
            src={getAssetPath(pageHeadImages.collection)}
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="container page-head-grid">
          <h1>{getLocalizedText(productsCopy.title, locale)}</h1>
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
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
