export type LogLevel = "debug" | "info" | "warn" | "error";

export type LogContext = Record<string, unknown>;

export type Logger = {
    debug: (message: string, context?: LogContext) => void;
    info: (message: string, context?: LogContext) => void;
    warn: (message: string, context?: LogContext) => void;
    error: (message: string, context?: LogContext) => void;
    child: (scope: string) => Logger;
};

const LEVEL_PRIORITY: Record<LogLevel, number> = {
    debug: 10,
    info: 20,
    warn: 30,
    error: 40,
};

const REDACTED_KEYS = /password|secret|token|cookie|authorization/i;

const isLogLevel = (value: unknown): value is LogLevel =>
    typeof value === "string" && Object.hasOwn(LEVEL_PRIORITY, value);

export const getLogLevel = (): LogLevel => {
    const configured =
        (typeof process !== "undefined" ? process.env?.LOG_LEVEL : undefined) ??
        (typeof import.meta !== "undefined" ? import.meta.env?.VITE_LOG_LEVEL : undefined);

    return isLogLevel(configured) ? (configured.toLowerCase() as LogLevel) : "info";
};

const sanitizeValue = (value: unknown, seen: WeakSet<object>): unknown => {
    if (value instanceof Error) {
        return {
            name: value.name,
            message: value.message,
            stack: value.stack,
        };
    }

    if (typeof value === "bigint") {
        return value.toString();
    }

    if (value && typeof value === "object") {
        if (seen.has(value)) {
            return "[Circular]";
        }

        seen.add(value);

        if (Array.isArray(value)) {
            return value.map((item) => sanitizeValue(item, seen));
        }

        return Object.fromEntries(
            Object.entries(value).map(([key, entry]) => [
                key,
                REDACTED_KEYS.test(key) ? "[REDACTED]" : sanitizeValue(entry, seen),
            ]),
        );
    }

    return value;
};

const serializeContext = (context?: LogContext): Record<string, unknown> => {
    if (!context) {
        return {};
    }

    return sanitizeValue(context, new WeakSet()) as Record<string, unknown>;
};

const writeLog = (level: LogLevel, scope: string, message: string, context?: LogContext): void => {
    if (LEVEL_PRIORITY[level] < LEVEL_PRIORITY[getLogLevel()]) {
        return;
    }

    const entry = {
        timestamp: new Date().toISOString(),
        level,
        scope,
        message,
        ...serializeContext(context),
    };

    const output = JSON.stringify(entry);
    if (level === "debug") {
        console.debug(output);
    } else if (level === "info") {
        console.info(output);
    } else if (level === "warn") {
        console.warn(output);
    } else {
        console.error(output);
    }
};

export const createLogger = (scope = "app"): Logger => ({
    debug: (message, context) => writeLog("debug", scope, message, context),
    info: (message, context) => writeLog("info", scope, message, context),
    warn: (message, context) => writeLog("warn", scope, message, context),
    error: (message, context) => writeLog("error", scope, message, context),
    child: (childScope) => createLogger(`${scope}:${childScope}`),
});

export const logger = createLogger();
