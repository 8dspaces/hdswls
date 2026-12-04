import type { Metadata } from "next";

import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
  title: "Trade enquiries",
  description:
    "Write to the Hudson Wilson Living trade desk about the collection, a single object, or a wholesale order.",
};

/**
 * 渲染联系我们页面。
 *
 * @returns 联系我们页面。
 */
export default function ContactPage(): React.JSX.Element {
  return <ContactContent />;
}
