import { beforeEach, describe, expect, it } from "vitest";

import {
    getMetricsSnapshot,
    incrementCounter,
    recordTiming,
    renderPrometheusMetrics,
    resetMetrics,
    setGauge,
} from "@/lib/metrics.ts";

describe("metrics registry", () => {
    beforeEach(() => {
        resetMetrics();
    });

    it("records counters, gauges and timings in the snapshot", () => {
        incrementCounter("saaskit_requests_total", { method: "GET" });
        incrementCounter("saaskit_requests_total", { method: "GET" }, 2);
        setGauge("saaskit_active_sessions", 4);
        recordTiming("saaskit_request_duration_seconds", 0.2, { method: "GET" });
        recordTiming("saaskit_request_duration_seconds", 0.4, { method: "GET" });

        const snapshot = getMetricsSnapshot();

        expect(snapshot.counters).toEqual([{ name: "saaskit_requests_total", labels: { method: "GET" }, value: 3 }]);
        expect(snapshot.gauges).toEqual([{ name: "saaskit_active_sessions", labels: {}, value: 4 }]);
        expect(snapshot.timings).toEqual([
            {
                name: "saaskit_request_duration_seconds",
                labels: { method: "GET" },
                count: 2,
                total: 0.6000000000000001,
                min: 0.2,
                max: 0.4,
            },
        ]);
    });

    it("renders Prometheus text exposition format", () => {
        incrementCounter("saaskit_requests_total", { method: "POST", route: 'api/"auth"' });
        setGauge("saaskit_uptime_seconds", 12);
        recordTiming("saaskit_request_duration_seconds", 0.25, { method: "POST" });

        const output = renderPrometheusMetrics();

        expect(output).toContain("# TYPE saaskit_requests_total counter");
        expect(output).toContain('saaskit_requests_total{method="POST",route="api/\\"auth\\""} 1');
        expect(output).toContain("# TYPE saaskit_uptime_seconds gauge");
        expect(output).toContain("saaskit_uptime_seconds 12");
        expect(output).toContain("# TYPE saaskit_request_duration_seconds summary");
        expect(output).toContain('saaskit_request_duration_seconds_count{method="POST"} 1');
        expect(output).toContain('saaskit_request_duration_seconds_sum{method="POST"} 0.25');
    });

    it("clears all metrics on reset", () => {
        incrementCounter("saaskit_requests_total");
        resetMetrics();

        const snapshot = getMetricsSnapshot();
        expect(snapshot.counters).toEqual([]);
        expect(snapshot.gauges).toEqual([]);
        expect(snapshot.timings).toEqual([]);
    });
});
