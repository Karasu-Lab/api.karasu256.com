export {};

declare global {
  interface Env {
    APP_ENV: 'local' | 'preview' | 'production';
    SERVER_VERSION?: string;
    CDN_DB: D1Database;
    DB: D1Database;
    HYPERDRIVE: Hyperdrive;
    AUTH_URL: string;
    CDN_BASE_URL: string;
    INTERNAL_API_SECRET: string;
    VERCEL_PROTECTION_BYPASS_SECRET?: string;
    GH_TOKEN?: string;
    ANDROID_DEEPLINK_INFO?: string;
    CF_TOKEN?: string;
    CLOUDFLARE_ACCOUNT_ID?: string;
    FIREBASE_ADMIN_PROJECT_ID: string;
    FIREBASE_ADMIN_CLIENT_EMAIL: string;
    FIREBASE_ADMIN_PRIVATE_KEY: string;
  }
}
