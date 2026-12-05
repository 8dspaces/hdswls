"use client";

import Link from "next/link";

import { useLocale } from "@/components/locale-provider";
import { categories, products } from "@/data/products";
import { aboutCopy, pageHeadImages, siteConfig, unitCopy } from "@/data/site";
import { getAssetPath, getResponsiveImage } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const aboutImage =
  products.find((product) => product.slug === "dining-table-and-chairs") ??
  products[0];

/**
 * 渲染关于我们页面，呈现品牌故事与产品类别。
 *
 * @returns 关于我们页面内容。
 */
export function AboutContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header className="page-head">
        <div className="page-head-media" aria-hidden="true">
          <img
            src={getAssetPath(pageHeadImages.story)}
            alt=""
            width={1920}
            height={1440}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="container page-head-grid">
          <h1>{getLocalizedText(aboutCopy.title, locale)}</h1>
        </div>
      </header>

      <section className="editorial-split section">
        <div className="container split-grid">
          <div className="split-copy">
            <h2>{getLocalizedText(aboutCopy.introTitle, locale)}</h2>
            {aboutCopy.introBody.map((paragraph, index) => (
              <p key={`intro-${index}`}>
                {getLocalizedText(paragraph, locale)}
              </p>
            ))}
          </div>

          <figure className="split-visual">
            <div className="print-frame">
              <img
                {...getResponsiveImage(aboutImage.images[0])}
                alt=""
                width={900}
                height={900}
                sizes="(max-width: 60rem) 90vw, 520px"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="wall-label">
              <span className="wall-label-name">
                {getLocalizedText(aboutImage.name, locale)}
              </span>
              <span className="wall-label-meta">
                {aboutImage.code}.{" "}
                {getLocalizedText(aboutCopy.imageCaption, locale)}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="holds section">
        <div className="container">
          <div className="section-head">
            <h2>{getLocalizedText(aboutCopy.holdsTitle, locale)}</h2>
          </div>

          <dl className="holds-rows">
            {categories.map((category) => {
              const count = products.filter(
                (product) => product.category === category.id,
              ).length;

              return (
                <div key={category.id}>
                  <dt>
                    <Link href={`/products#${category.id}`} prefetch={false}>
                      {getLocalizedText(category.name, locale)}
                    </Link>
                  </dt>
                  <dd>{getLocalizedText(category.descriptor, locale)}</dd>
                  <dd className="holds-count">
                    {count} {getLocalizedText(unitCopy.objects, locale)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <section className="close-band">
        <div className="container close-grid">
          <div>
            <h2>{getLocalizedText(aboutCopy.closeTitle, locale)}</h2>
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
