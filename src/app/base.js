/**
 * Router basename. On GitHub Pages the site lives under /ELDIK.KG; on a custom
 * domain (eldik.kg) it is served from the root. A file opened from disk uses an
 * in-memory router, so it needs no basename.
 */
export const IS_FILE = location.protocol === 'file:';
export const BASENAME = IS_FILE ? '' : (location.pathname.match(/^\/ELDIK\.KG/i)?.[0] ?? '');
