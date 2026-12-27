import { existsSync } from "node:fs";

import { getMetricsSnapshot } from "@/lib/metrics.ts";

const SERVICE_NAME = "saaskit";
const SERVICE_VERSION = process.env.APP_VERSION ?? process.env.npm_package_version ?? "1.0.0";
const DATABASE_PATH = process.env.DATABASE_PATH ?? "./sqlite.db";

export type HealthReport = {
    status: "ok" | "degraded";
    service: string;
    version: string;
    timestamp: string;
    uptimeSeconds: number;
    checks: {
        database: {
            status: "ok" | "not_initialized";
        };
    };
    metrics: {
        counters: number;
        gauges: number;
        timings: number;
    };
};

export const getHealthStatus = (): HealthReport => {
    const databaseStatus = existsSync(DATABASE_PATH) ? "ok" : "not_initialized";
    const snapshot = getMetricsSnapshot();

    return {
        status: databaseStatus === "ok" ? "ok" : "degraded",
        service: SERVICE_NAME,
        version: SERVICE_VERSION,
        timestamp: new Date().toISOString(),
        uptimeSeconds: Math.round(process.uptime()),
        checks: {
            database: {
                status: databaseStatus,
            },
        },
        metrics: {
            counters: snapshot.counters.length,
            gauges: snapshot.gauges.length,
            timings: snapshot.timings.length,
        },
    };
};
