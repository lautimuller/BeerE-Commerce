/**
 * Converts a brand string to URL-safe slug
 * @param {string} brand - e.g. "Modelo Especial"
 * @returns {string} - e.g. "modelo-especial"
 */
export const slugifyBrand = (brand) => {
    return brand
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')  // remove special chars
      .replace(/\s+/g, '-')      // spaces → hyphens
      .replace(/-+/g, '-');      // collapse multiple hyphens
  };
  
  /**
   * Builds the full product URL slug
   * @param {number} id
   * @param {string} brand
   * @returns {string} - e.g. "127-modelo-especial"
   */
  export const buildProductSlug = (id, brand) => {
    return `${id}-${slugifyBrand(brand)}`;
  };
  
  /**
   * Extracts product ID from slug
   * @param {string} slug - e.g. "127-modelo-especial"
   * @returns {string} - e.g. "127"
   */
  export const getIdFromSlug = (slug) => {
    return slug?.split('-')[0] ?? null;
  };