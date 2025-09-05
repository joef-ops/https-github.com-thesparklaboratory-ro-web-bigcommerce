import type { FirebaseOptions } from "firebase/app";

type AppConfig = {
  stage: string;
  baseUrl: string;
  googleTenantId: string;
  firebaseOptions: FirebaseOptions;
  googleApiKey: string;
  supportEmail: string;
  muiLicenseKey: string;
  sentryDsn: string;
};

const firebaseOptions = import.meta.env.VITE_APP_FIREBASE_OPTIONS;
export const appConfig: AppConfig = {
  supportEmail: "john@example.com",
  googleApiKey: import.meta.env.VITE_APP_GOOGLE_API_KEY,
  stage: import.meta.env.VITE_APP_STAGE || "local",
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  googleTenantId: import.meta.env.VITE_APP_GOOGLE_TENANT_ID,
  firebaseOptions: firebaseOptions ? JSON.parse(firebaseOptions) : {},
  muiLicenseKey: import.meta.env.VITE_MUI_LICENSE_KEY || "",
  sentryDsn: import.meta.env.VITE_SENTRY_DSN || "",
};
