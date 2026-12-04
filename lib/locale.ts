import type { LocalizedText, Locale } from "@/data/products";

/**
 * 按当前语言取出对应文案。
 *
 * @param text 中英文文案对象。
 * @param locale 当前语言。
 * @returns 当前语言对应的文本。
 */
export function getLocalizedText(
  text: LocalizedText,
  locale: Locale,
): string {
  return text[locale];
}
