"use client";

import { useLocale } from "@/components/locale-provider";
import { contactCopy, siteConfig } from "@/data/site";
import { getLocalizedText } from "@/lib/locale";

/**
 * 渲染联系我们页面，以商务邮箱为核心的写信式版面。
 *
 * @returns 联系我们页面内容。
 */
export function ContactContent(): React.JSX.Element {
  const { locale } = useLocale();

  return (
    <>
      <header className="page-head">
        <div className="container page-head-grid">
          <h1>{getLocalizedText(contactCopy.title, locale)}</h1>
          <p className="lead">{getLocalizedText(contactCopy.lede, locale)}</p>
        </div>
      </header>

      <section className="contact-letter section">
        <div className="container letter-grid">
          <div className="letter">
            <h2>{getLocalizedText(contactCopy.emailHeading, locale)}</h2>
            <a
              className="letter-email"
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
            <p className="letter-note">
              {getLocalizedText(contactCopy.emailNote, locale)}
            </p>
            <p className="letter-domain">{siteConfig.domain}</p>
          </div>

          <div className="letter-side">
            <h2>{getLocalizedText(contactCopy.includeHeading, locale)}</h2>
            <dl className="contact-rows">
              {contactCopy.includeRows.map((row, index) => (
                <div key={`contact-${index}`}>
                  <dt>{getLocalizedText(row.title, locale)}</dt>
                  <dd>{getLocalizedText(row.body, locale)}</dd>
                </div>
              ))}
            </dl>
            <p className="contact-note">
              {getLocalizedText(contactCopy.note, locale)}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
