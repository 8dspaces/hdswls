"use client";

import { useLocale } from "@/components/locale-provider";
import { products } from "@/data/products";
import { contactCopy, siteConfig } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

const headerImage =
  products.find((product) => product.slug === "coffee-machine") ?? products[0];

/**
 * 渲染联系我们页面，以商务邮箱为核心。
 *
 * @returns 联系我们页面内容。
 */
export function ContactContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header
        className="page-head"
        style={
          {
            "--page-image": `url(${getAssetPath(headerImage.images[0])})`,
          } as React.CSSProperties
        }
      >
        <div className="container page-head-grid">
          <h1>{getLocalizedText(contactCopy.title, locale)}</h1>
        </div>
      </header>

      <section className="contact-letter section">
        <div className="container">
          <div className="letter">
            <h2>{getLocalizedText(contactCopy.emailHeading, locale)}</h2>
            <a className="letter-email" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <p className="letter-domain">{siteConfig.domain}</p>
          </div>
        </div>
      </section>
    </>
  );
}
