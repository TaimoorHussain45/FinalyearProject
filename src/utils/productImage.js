import { IMAGE_BASE_URL } from "../constant/api";

/** Shown when a product image is missing or fails to load */
export const PRODUCT_IMAGE_PLACEHOLDER = "/placeholder-image.jpg";

const CLOUDINARY_CLOUD_NAME =
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "de1kgmquk";

function isCloudinaryPublicId(url) {
  return (
    url.startsWith("shopco/") ||
    (url.includes("/") && !url.includes(".") && !url.startsWith("http"))
  );
}

/**
 * Resolve a product image URL for display.
 * - Cloudinary secure URLs: returned as-is
 * - Cloudinary public_id (legacy bad storage): built into secure URL
 * - Legacy relative paths (/uploads/, /Images/): prefixed with IMAGE_BASE_URL
 * - Legacy bare filenames: assumed to be under /uploads/
 */
export function resolveProductImageUrl(url) {
  if (!url) return null;

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  if (url.startsWith("/")) {
    return `${IMAGE_BASE_URL}${url.replace(/^\//, "")}`;
  }

  if (isCloudinaryPublicId(url)) {
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${url}`;
  }

  return `${IMAGE_BASE_URL}uploads/${url}`;
}

/** Accepts an image object `{ url }` or a raw URL string. */
export function resolveProductImage(image) {
  if (!image) return null;
  const url = typeof image === "string" ? image : image.url;
  return resolveProductImageUrl(url);
}

/** Use as img onError handler to swap to placeholder */
export function handleProductImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = PRODUCT_IMAGE_PLACEHOLDER;
}
