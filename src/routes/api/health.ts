import { createFileRoute } from "@tanstack/react-router";

import { getHealthStatus } from "@/lib/health.ts";

export const Route = createFileRoute("/api/health")({
    server: {
        handlers: {
            GET: () => {
                const report = getHealthStatus();

                return Response.json(report, {
                    status: report.status === "ok" ? 200 : 503,
                    headers: {
                        "cache-control": "no-store",
                    },
                });
            },
        },
    },
});
