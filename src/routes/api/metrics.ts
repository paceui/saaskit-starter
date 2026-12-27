import { createFileRoute } from "@tanstack/react-router";

import { renderPrometheusMetrics } from "@/lib/metrics.ts";

export const Route = createFileRoute("/api/metrics")({
    server: {
        handlers: {
            GET: () => {
                return new Response(renderPrometheusMetrics(), {
                    status: 200,
                    headers: {
                        "content-type": "text/plain; version=0.0.4; charset=utf-8",
                        "cache-control": "no-store",
                    },
                });
            },
        },
    },
});
