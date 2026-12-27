import { createFileRoute } from "@tanstack/react-router";

import { auth } from "@/features/auth/auth.ts";
import { incrementCounter, recordTiming } from "@/lib/metrics.ts";

const handleAuthRequest = async (request: Request) => {
    const startedAt = performance.now();
    const response = await auth.handler(request);
    const durationSeconds = (performance.now() - startedAt) / 1000;

    incrementCounter("saaskit_auth_requests_total", {
        method: request.method,
        status: String(response.status),
    });
    recordTiming("saaskit_auth_request_duration_seconds", durationSeconds, {
        method: request.method,
    });

    return response;
};

export const Route = createFileRoute("/api/auth/$")({
    server: {
        handlers: {
            GET: ({ request }) => handleAuthRequest(request),
            POST: ({ request }) => handleAuthRequest(request),
        },
    },
});
