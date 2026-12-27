
/**
 * Belanjaan Pasar
 * Centralized application links
 *
 * Isi URL setelah aplikasi resmi tersedia
 * di Google Play Store.
 */

export const GOOGLE_PLAY_URL = "";

export const isAppAvailable =
  GOOGLE_PLAY_URL.trim().length > 0;

export const APP_STATUS = isAppAvailable
  ? "available"
  : "coming-soon";
