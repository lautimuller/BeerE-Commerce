/**
 * Converts price from cents to formatted dollar string
 * @param {number} cents
 * @returns {string} e.g. 2640 → "$26.40"
 */
export const formatPrice = (cents) => {
    if (typeof cents !== 'number' || isNaN(cents)) return '—';
    return new Intl.NumberFormat('en-US', {
      style:    'currency',
      currency: 'USD',
    }).format(cents / 100);
  };
  
  /**
   * Formats a rating number to one decimal place
   * @param {number} rating
   * @returns {string} e.g. 4.9 → "4.9"
   */
  export const formatRating = (rating) => {
    if (typeof rating !== 'number' || isNaN(rating)) return null;
    return rating.toFixed(1);
  };
  
  /**
   * Returns the minimum price among all SKUs of a product
   * @param {Array} skus - array of sku codes
   * @param {Object} stockPriceMap - map of sku → { price, stock }
   * @returns {number|null} price in cents
   */
  export const getMinPrice = (skus, stockPriceMap) => {
    if (!skus?.length || !stockPriceMap) return null;
  
    const prices = skus
      .map((sku) => stockPriceMap[sku.code]?.price)
      .filter((price) => typeof price === 'number');
  
    return prices.length ? Math.min(...prices) : null;
  };