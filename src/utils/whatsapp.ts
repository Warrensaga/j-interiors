/**
 * Generates a pre-filled WhatsApp link for contacting J. Hermés Interiors.
 * Store Phone: +254 706 491933
 */
export const waLink = (message: string = ''): string => {
  return `https://wa.me/254706491933?text=${encodeURIComponent(message)}`;
};
