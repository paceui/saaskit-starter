import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createLogger } from "@/lib/logger.ts";

const originalLogLevel = process.env.LOG_LEVEL;

describe("structured logger", () => {
    beforeEach(() => {
        process.env.LOG_LEVEL = "debug";
    });

    afterEach(() => {
        process.env.LOG_LEVEL = originalLogLevel;
        vi.restoreAllMocks();
    });

    it("writes JSON log entries with scope, metadata and redacted sensitive fields", () => {
        const infoSpy = vi.spyOn(console, "info").mockImplementation(() => undefined);
        const log = createLogger("auth");

        log.info("Login attempt", {
            userId: "user-1",
            password: "super-secret",
            nested: {
                token: "abc123",
            },
            error: new Error("boom"),
        });

        expect(infoSpy).toHaveBeenCalledTimes(1);
        const entry = JSON.parse(infoSpy.mock.calls[0]?.[0] as string);

        expect(entry).toMatchObject({
            level: "info",
            scope: "auth",
            message: "Login attempt",
            userId: "user-1",
            password: "[REDACTED]",
            nested: {
                token: "[REDACTED]",
            },
            error: {
                name: "Error",
                message: "boom",
            },
        });
        expect(typeof entry.timestamp).toBe("string");
    });

    it("supports child scopes and filters lower-priority logs", () => {
        process.env.LOG_LEVEL = "warn";
        const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => undefined);
        const infoSpy = vi.spyOn(console, "info").mockImplementation(() => undefined);
        const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);

        const log = createLogger("app").child("forms");
        log.debug("debug message");
        log.info("info message");
        log.warn("warn message", { attempt: 2 });

        expect(debugSpy).not.toHaveBeenCalled();
        expect(infoSpy).not.toHaveBeenCalled();
        expect(warnSpy).toHaveBeenCalledTimes(1);

        const entry = JSON.parse(warnSpy.mock.calls[0]?.[0] as string);
        expect(entry.scope).toBe("app:forms");
        expect(entry.attempt).toBe(2);
    });
});
