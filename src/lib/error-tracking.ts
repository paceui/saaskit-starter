import * as Sentry from "@sentry/react";

import { logger } from "@/lib/logger.ts";

const log = logger.child("error-tracking");

let initialized = false;

const getDsn = (): string | undefined => import.meta.env?.VITE_SENTRY_DSN;

export const isErrorTrackingEnabled = (): boolean => Boolean(getDsn());

export const initErrorTracking = (): void => {
    if (initialized || typeof window === "undefined") {
        return;
    }

    initialized = true;

    const dsn = getDsn();
    if (!dsn) {
        log.info("Error tracking disabled: VITE_SENTRY_DSN is not configured");
        return;
    }

    const configuredSampleRate = Number(import.meta.env?.VITE_SENTRY_TRACES_SAMPLE_RATE ?? 0.1);
    const tracesSampleRate = Number.isFinite(configuredSampleRate) ? configuredSampleRate : 0.1;

    Sentry.init({
        dsn,
        environment: import.meta.env.MODE,
        tracesSampleRate,
        integrations: [Sentry.browserTracingIntegration()],
    });

    log.info("Error tracking initialized", { environment: import.meta.env.MODE });
};

export const captureException = (error: unknown, context?: Record<string, unknown>): void => {
    const normalizedError = error instanceof Error ? error : new Error(String(error));

    log.error(normalizedError.message, {
        error: normalizedError,
        ...context,
    });

    if (typeof window === "undefined" || !isErrorTrackingEnabled()) {
        return;
    }

    initErrorTracking();

    Sentry.withScope((scope) => {
        if (context) {
            Object.entries(context).forEach(([key, value]) => {
                scope.setExtra(key, value);
            });
        }
        Sentry.captureException(normalizedError);
    });
};

export const captureMessage = (message: string, context?: Record<string, unknown>): void => {
    log.info(message, context);

    if (typeof window === "undefined" || !isErrorTrackingEnabled()) {
        return;
    }

    initErrorTracking();

    Sentry.withScope((scope) => {
        if (context) {
            Object.entries(context).forEach(([key, value]) => {
                scope.setExtra(key, value);
            });
        }
        Sentry.captureMessage(message);
    });
};
