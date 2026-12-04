import type { Metadata } from "next";

import { HomeContent } from "@/components/home-content";

export const metadata: Metadata = {
  title: "Objects for the way you live",
  description:
    "Five collections and thirty-nine home objects, from storage and outdoor living to furniture, lighting and small appliances.",
};

/**
 * 渲染首页。
 *
 * @returns 首页页面。
 */
export default function HomePage(): React.JSX.Element {
  return <HomeContent />;
}
