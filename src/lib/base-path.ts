export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a root-absolute path with the deployment base path.
 * Needed for GitHub Pages project sites, where the app is served
 * from a subfolder (e.g. /forma). No-op when the base path is empty.
 */
export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}
