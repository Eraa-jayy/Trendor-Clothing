// ============================================================
// TRENDOR - Utility Functions
// ============================================================

/**
 * Format a number as Indonesian Rupiah currency
 * @param {number} price - Price in IDR
 * @returns {string} Formatted price string
 */
export const formatPrice = (price) =>
  `Rp ${price.toLocaleString("id-ID")}`;

/**
 * Calculate discount percentage
 * @param {number} original - Original price
 * @param {number} current - Current selling price
 * @returns {number} Discount percentage
 */
export const calcDiscount = (original, current) =>
  Math.round(((original - current) / original) * 100);

/**
 * Truncate a string to a maximum length
 * @param {string} str - Input string
 * @param {number} max - Maximum character length
 * @returns {string} Truncated string
 */
export const truncate = (str, max = 60) =>
  str.length > max ? str.slice(0, max) + "..." : str;
