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
