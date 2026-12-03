/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** "1" = preview build (noindex, visible fact placeholders). Unset = production. */
  readonly PUBLIC_PREVIEW?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface WindowEventMap {
  /** Booking API (shared contract): open the booking sheet, optionally prefilled. */
  'book:open': CustomEvent<{ machine?: string; brand?: string; symptom?: string; source?: string }>;
  /** Fired by the booking sheet when it closes. */
  'book:close': CustomEvent<{ source?: string }>;
}
