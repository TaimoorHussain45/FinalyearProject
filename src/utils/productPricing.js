/**
 * Product price fields:
 * - price: original / regular price
 * - discountPrice: sale price (must be less than price when set)
 */
export function getProductPricing(product) {
  const originalPrice = Number(product?.price) || 0;
  const discountPrice =
    product?.discountPrice != null ? Number(product.discountPrice) : null;

  const hasDiscount =
    discountPrice != null &&
    discountPrice > 0 &&
    originalPrice > 0 &&
    discountPrice < originalPrice;

  const salePrice = hasDiscount ? discountPrice : originalPrice;
  const savings = hasDiscount ? originalPrice - salePrice : 0;
  const discountPercent =
    hasDiscount && originalPrice > 0
      ? Math.round((savings / originalPrice) * 100)
      : 0;

  return {
    originalPrice,
    salePrice,
    hasDiscount,
    savings,
    discountPercent,
  };
}
