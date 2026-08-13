const pending = new Set();

/**
 * Run an async action at most once per key while a prior call is in flight.
 * @returns {Promise<{ skipped: boolean, result?: unknown }>}
 */
export async function withInFlightGuard(key, fn) {
  if (pending.has(key)) {
    return { skipped: true };
  }

  pending.add(key);
  try {
    const result = await fn();
    return { skipped: false, result };
  } finally {
    pending.delete(key);
  }
}

export function isInFlight(key) {
  return pending.has(key);
}

export function cartAddKey(item) {
  const product = item.product || item.id || "";
  const color = item.selectedColor ?? "";
  const size = item.selectedSize ?? "";
  return `cart-add:${product}:${color}:${size}`;
}

export function cartRemoveKey(itemId) {
  return `cart-remove:${itemId}`;
}
