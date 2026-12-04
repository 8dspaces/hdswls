import type { Metadata } from "next";

import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Hudson Wilson Living is a home and lifestyle catalogue for storage, outdoor living, furniture, lighting and the kitchen.",
};

/**
 * 渲染关于我们页面。
 *
 * @returns 关于我们页面。
 */
export default function AboutPage(): React.JSX.Element {
  return <AboutContent />;
}
