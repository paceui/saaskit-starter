import { existsSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { getHealthStatus } from "@/lib/health.ts";
import { incrementCounter, resetMetrics } from "@/lib/metrics.ts";

vi.mock("node:fs", () => ({
    existsSync: vi.fn(),
}));

describe("getHealthStatus", () => {
    beforeEach(() => {
        resetMetrics();
        vi.mocked(existsSync).mockReset();
    });

    it("reports ok when the database file exists", () => {
        vi.mocked(existsSync).mockReturnValue(true);
        incrementCounter("saaskit_requests_total");

        const report = getHealthStatus();

        expect(report.status).toBe("ok");
        expect(report.service).toBe("saaskit");
        expect(report.checks.database.status).toBe("ok");
        expect(report.metrics.counters).toBe(1);
        expect(typeof report.timestamp).toBe("string");
    });

    it("reports degraded when the database has not been initialized", () => {
        vi.mocked(existsSync).mockReturnValue(false);

        const report = getHealthStatus();

        expect(report.status).toBe("degraded");
        expect(report.checks.database.status).toBe("not_initialized");
    });
});
