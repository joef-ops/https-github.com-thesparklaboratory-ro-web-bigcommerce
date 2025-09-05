import * as Sentry from "@sentry/react";
import { appConfig } from "./AppConfig";

Sentry.init({
  dsn: appConfig.sentryDsn,
  integrations: [
    Sentry.browserTracingIntegration(),
  ],
  tracesSampleRate: 1.0,
});

export default Sentry;
