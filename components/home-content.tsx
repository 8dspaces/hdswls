"use client";

import Link from "next/link";

import { useLocale } from "@/components/locale-provider";
import { categories, products } from "@/data/products";
import { homeCopy, siteConfig, unitCopy } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const selectedSlugs = [
  "stackable-storage-box",
  "two-seater-sofa",
  "glass-pendant-light",
];

const heroProduct =
  products.find((product) => product.slug === "floor-lamp") ?? products[0];

/**
 * 渲染首页内容：品牌首屏、五个系列、精选物件、品牌主张、目录说明与商务收口。
 *
 * @returns 首页内容。
 */
export function HomeContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>{getLocalizedText(homeCopy.heroTitle, locale)}</h1>
            <p className="lead">
              {getLocalizedText(homeCopy.heroLede, locale)}
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/products" prefetch={false}>
                {getLocalizedText(homeCopy.heroPrimary, locale)}
              </Link>
              <Link className="text-link" href="/contact" prefetch={false}>
                {getLocalizedText(homeCopy.heroSecondary, locale)}
              </Link>
            </div>
          </div>

          <figure className="hero-visual">
            <div className="print-frame">
              <img
                src={getAssetPath(heroProduct.images[0])}
                alt=""
                width={1024}
                height={1024}
                fetchPriority="high"
              />
            </div>
            <figcaption className="wall-label">
              <span className="wall-label-name">
                {getLocalizedText(homeCopy.heroCaptionName, locale)}
              </span>
              <span className="wall-label-meta">
                {getLocalizedText(homeCopy.heroCaptionMeta, locale)}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="collections section">
        <div className="container">
          <div className="section-head">
            <h2>{getLocalizedText(homeCopy.collectionsTitle, locale)}</h2>
            <p className="section-note">
              {getLocalizedText(homeCopy.collectionsNote, locale)}
            </p>
          </div>

          <div className="strip-rail">
            {categories.map((category, index) => {
              const count = products.filter(
                (product) => product.category === category.id,
              ).length;

              return (
                <Link
                  key={category.id}
                  href={`/products#${category.id}`}
                  prefetch={false}
                  className={`collection-strip strip-${index + 1}`}
                >
                  <span className="strip-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="strip-name">
                    {getLocalizedText(category.name, locale)}
                  </span>
                  <span className="strip-count">
                    {count} {getLocalizedText(unitCopy.objects, locale)}
                  </span>
                  <span className="strip-stain" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="selected section">
        <div className="container">
          <div className="section-head">
            <h2>{getLocalizedText(homeCopy.selectedTitle, locale)}</h2>
            <p className="section-note">
              {getLocalizedText(homeCopy.selectedNote, locale)}
            </p>
          </div>

          <div className="selected-grid">
            {selectedSlugs.map((slug) => {
              const product = products.find((item) => item.slug === slug);

              if (!product) {
                return null;
              }

              const category = categories.find(
                (item) => item.id === product.category,
              );

              return (
                <Link
                  key={product.slug}
                  href={`/products#${product.slug}`}
                  prefetch={false}
                  className="object-card"
                >
                  <span className="object-frame">
                    <img
                      src={getAssetPath(product.images[0])}
                      alt=""
                      width={1024}
                      height={1024}
                      loading="lazy"
                    />
                  </span>
                  <span className="wall-label">
                    <span className="wall-label-name">
                      {getLocalizedText(product.name, locale)}
                    </span>
                    <span className="wall-label-meta">
                      {product.code}.
                      {" "}
                      {category
                        ? getLocalizedText(category.name, locale)
                        : ""}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="statement-section" aria-label="Statement">
        <div className="container">
          <p className="statement">
            {getLocalizedText(homeCopy.statement, locale)}
          </p>
        </div>
      </section>

      <section className="kept section">
        <div className="container">
          <h2>{getLocalizedText(homeCopy.keptTitle, locale)}</h2>
          <dl className="kept-rows">
            {homeCopy.keptRows.map((row, index) => (
              <div key={`kept-${index}`}>
                <dt>{getLocalizedText(row.title, locale)}</dt>
                <dd>{getLocalizedText(row.body, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="close-band">
        <div className="container close-grid">
          <div>
            <h2>{getLocalizedText(homeCopy.closeTitle, locale)}</h2>
            <p>{getLocalizedText(homeCopy.closeLede, locale)}</p>
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
