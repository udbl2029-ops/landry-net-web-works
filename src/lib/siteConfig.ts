/**
 * Configuration centrale du site web Landry Net.
 */
function resolveSiteUrl(): string {
  const envUrl =
    (typeof import.meta !== "undefined" && import.meta.env?.["VITE_SITE_URL"]) ||
    (typeof process !== "undefined" && process.env?.["VITE_SITE_URL"]) ||
    "";

  const trimmed = String(envUrl).trim().replace(/\/+$/, "");
  if (trimmed) return trimmed;

  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }

  return "https://landryit.com";
}

export const SITE_URL: string = resolveSiteUrl();

function resolveSiteHost(): string {
  try {
    return new URL(SITE_URL).host;
  } catch {
    return SITE_URL.replace(/^https?:\/\//, "");
  }
}

export const SITE_HOST: string = resolveSiteHost();

export const isProduction: boolean = Boolean(
  (typeof import.meta !== "undefined" && import.meta.env?.PROD && import.meta.env?.["VITE_VERCEL_ENV"] !== "preview") ||
  (typeof process !== "undefined" && process.env?.["NODE_ENV"] === "production" && process.env?.["VERCEL_ENV"] !== "preview"),
);

export const isPreviewDeployment: boolean = !isProduction;

export function absoluteUrl(path = "/"): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

export function getOptimizedOgImageUrl(imageUrl?: string | null): string {
  if (!imageUrl || typeof imageUrl !== "string" || !imageUrl.trim()) {
    return absoluteUrl("/og-landry-net.jpg");
  }
  const trimmed = imageUrl.trim();
  if (trimmed.includes("res.cloudinary.com") && trimmed.includes("/upload/")) {
    if (trimmed.includes("/c_fill,w_1200,h_630")) return trimmed;
    return trimmed.replace("/upload/", "/upload/c_fill,w_1200,h_630,f_jpg,q_auto/");
  }
  if (trimmed.startsWith("/")) return absoluteUrl(trimmed);
  return trimmed;
}

export interface OptimizeImageOptions {
  width?: number;
  height?: number;
  quality?: "auto" | "auto:good" | "auto:best" | "auto:eco" | number;
  format?: "auto" | "webp" | "avif" | "jpg" | "png";
  crop?: "fill" | "scale" | "limit" | "fit" | "thumb";
}

export function getOptimizedImageUrl(imageUrl?: string | null, options?: OptimizeImageOptions): string {
  if (!imageUrl || typeof imageUrl !== "string" || !imageUrl.trim()) return "";
  const trimmed = imageUrl.trim();
  if (trimmed.includes("res.cloudinary.com") && trimmed.includes("/upload/")) {
    const format = options?.format ?? "auto";
    const quality = options?.quality ?? "auto:best";
    const parts: string[] = [`f_${format}`, `q_${quality}`];
    if (options?.width) parts.push(`w_${options.width}`);
    if (options?.height) parts.push(`h_${options.height}`);
    if (options?.crop) parts.push(`c_${options.crop}`);
    const transform = parts.join(",");
    if (trimmed.includes(`/upload/${transform}/`)) return trimmed;
    return trimmed.replace("/upload/", `/upload/${transform}/`);
  }
  return trimmed;
}

export const siteConfig = {
  url: SITE_URL,
  host: SITE_HOST,
  absoluteUrl,
  getOptimizedOgImageUrl,
  getOptimizedImageUrl,
};

export default siteConfig;