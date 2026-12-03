/**
 * Build mode. Preview = `astro dev`, or any build with PUBLIC_PREVIEW=1 (deploy:preview).
 * Production = everything else; production builds refuse to render placeholder facts.
 */
const flag = String(import.meta.env.PUBLIC_PREVIEW ?? '').toLowerCase();

export const IS_PREVIEW: boolean = Boolean(import.meta.env.DEV) || flag === '1' || flag === 'true';
export const IS_PRODUCTION = !IS_PREVIEW;
export const MODE: 'preview' | 'production' = IS_PREVIEW ? 'preview' : 'production';
