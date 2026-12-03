const BASE_URL =
  (typeof import.meta !== 'undefined' && (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) || '/';

const LEGACY_SRC_IMAGES = [
  'hero_digital_agency_1793350516690.jpg',
  'portfolio_brand_identity_1793350518908.jpg',
  'portfolio_saas_platform_1793350516787.jpg',
];

/**
 * Resolves static public/ and legacy /src/assets/ paths so all images and icons
 * load reliably under both Vite dev ('/') and GitHub Pages ('/Cyber/'),
 * while remaining safe to import inside Node.js (server.ts via tsx).
 */
export function resolveAssetPath(assetPath?: string | null): string {
  if (!assetPath) return '';
  const trimmed = assetPath.trim();
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:')
  ) {
    return trimmed;
  }

  const normalizedBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;

  // Remap legacy raw /src/assets/images/* strings (including cached localStorage posts) to public/assets/images/*
  for (const fileName of LEGACY_SRC_IMAGES) {
    if (trimmed.includes(fileName)) {
      return `${normalizedBase}assets/images/${fileName}`;
    }
  }

  if (normalizedBase !== '/' && trimmed.startsWith(normalizedBase)) {
    return trimmed;
  }

  const relativePath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${relativePath}`;
}

export const BRAND_LOGO_URL = resolveAssetPath('assets/aistudio/image_a930ab56.png');
export const CYBER_SERVICES_LOGO_URL = BRAND_LOGO_URL;

export const POSTER_ALL_CYBER_URL = resolveAssetPath('assets/aistudio/image_34753203.png');
export const POSTER_PASSPORT_URL = resolveAssetPath('assets/aistudio/image_79b339fe.png');
export const POSTER_SCHOLARSHIP_URL = resolveAssetPath('assets/aistudio/image_23fe74a6.png');

export const HERO_DIGITAL_URL = resolveAssetPath('assets/images/hero_digital_agency_1793350516690.jpg');
export const PORTFOLIO_BRAND_URL = resolveAssetPath('assets/images/portfolio_brand_identity_1793350518908.jpg');
export const PORTFOLIO_SAAS_URL = resolveAssetPath('assets/images/portfolio_saas_platform_1793350516787.jpg');
