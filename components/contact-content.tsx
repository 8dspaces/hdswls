"use client";

import { useLocale } from "@/components/locale-provider";
import { contactCopy, pageHeadImages, siteConfig } from "@/data/site";
import { getAssetPath } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

/**
 * 渲染联系我们页面，以商务邮箱为核心。
 *
 * @returns 联系我们页面内容。
 */
export function ContactContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header className="page-head">
        <div className="page-head-media" aria-hidden="true">
          <img
            src={getAssetPath(pageHeadImages.tradeDesk)}
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
        </div>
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
            <div className="letter-address">
              <p className="letter-address-label">
                {getLocalizedText(contactCopy.addressHeading, locale)}
              </p>
              <address className="letter-address-text">
                {getLocalizedText(siteConfig.address, locale)}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
