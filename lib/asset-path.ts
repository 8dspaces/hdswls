const assetBasePath = process.env.NEXT_PUBLIC_ASSET_BASE_PATH ?? "";

/**
 * 为静态资源补齐 GitHub Pages 仓库路径前缀。
 *
 * @param path 以 / 开头的静态资源路径。
 * @returns 可用于页面渲染的完整资源路径。
 */
export function getAssetPath(path: string): string {
  if (!path.startsWith("/")) {
    return path;
  }

  return `${assetBasePath}${path}`;
}

/**
 * 生成图片的响应式地址，按命名约定附带 480px 宽度版本。
 *
 * @param path 以 / 开头的 WebP 图片路径。
 * @returns 原图地址，WebP 图片同时返回 srcSet。
 */
export function getResponsiveImage(path: string): {
  src: string;
  srcSet?: string;
} {
  const src = getAssetPath(path);

  if (!path.endsWith(".webp")) {
    return { src };
  }

  const compact = getAssetPath(path.replace(/\.webp$/, "-480.webp"));

  return {
    src,
    srcSet: `${compact} 480w, ${src} 900w`,
  };
}

/**
 * 返回 WebP 图片的 480px 紧凑版本，用于缩略图。
 *
 * @param path 以 / 开头的 WebP 图片路径。
 * @returns 紧凑版本资源路径。
 */
export function getCompactImage(path: string): string {
  return getAssetPath(path.replace(/\.webp$/, "-480.webp"));
}
