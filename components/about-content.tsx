"use client";

import Link from "next/link";

import { useLocale } from "@/components/locale-provider";
import { categories, products } from "@/data/products";
import { aboutCopy, siteConfig, unitCopy } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const aboutImage =
  products.find((product) => product.slug === "dining-table-and-chairs") ??
  products[0];

/**
 * 渲染关于我们页面，说明品牌范围、目录结构与选品方式。
 *
 * @returns 关于我们页面内容。
 */
export function AboutContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header className="page-head">
        <div className="container page-head-grid">
          <h1>{getLocalizedText(aboutCopy.title, locale)}</h1>
          <p className="lead">{getLocalizedText(aboutCopy.lede, locale)}</p>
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
                src={getAssetPath(aboutImage.images[0])}
                alt=""
                width={1024}
                height={1024}
                loading="lazy"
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
            <p className="section-note">
              {getLocalizedText(aboutCopy.holdsNote, locale)}
            </p>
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

      <section className="choose section">
        <div className="container">
          <h2>{getLocalizedText(aboutCopy.chooseTitle, locale)}</h2>
          <dl className="choose-rows">
            {aboutCopy.chooseRows.map((row, index) => (
              <div key={`choose-${index}`}>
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
            <h2>{getLocalizedText(aboutCopy.closeTitle, locale)}</h2>
            <p>{getLocalizedText(aboutCopy.closeLede, locale)}</p>
          </div>
          <a className="close-email" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
