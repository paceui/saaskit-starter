export type MetricLabels = Record<string, string>;

type Counter = {
    name: string;
    labels: MetricLabels;
    value: number;
};

type Gauge = {
    name: string;
    labels: MetricLabels;
    value: number;
};

type Timing = {
    name: string;
    labels: MetricLabels;
    count: number;
    total: number;
    min: number;
    max: number;
};

const counters = new Map<string, Counter>();
const gauges = new Map<string, Gauge>();
const timings = new Map<string, Timing>();

const normalizeLabels = (labels: MetricLabels = {}): MetricLabels =>
    Object.fromEntries(Object.entries(labels).sort(([first], [second]) => first.localeCompare(second)));

const createKey = (name: string, labels: MetricLabels): string => `${name}:${JSON.stringify(labels)}`;

export const incrementCounter = (name: string, labels: MetricLabels = {}, amount = 1): void => {
    const normalizedLabels = normalizeLabels(labels);
    const key = createKey(name, normalizedLabels);
    const existing = counters.get(key);

    counters.set(key, {
        name,
        labels: normalizedLabels,
        value: (existing?.value ?? 0) + amount,
    });
};

export const setGauge = (name: string, value: number, labels: MetricLabels = {}): void => {
    const normalizedLabels = normalizeLabels(labels);
    gauges.set(createKey(name, normalizedLabels), {
        name,
        labels: normalizedLabels,
        value,
    });
};

export const recordTiming = (name: string, value: number, labels: MetricLabels = {}): void => {
    const normalizedLabels = normalizeLabels(labels);
    const key = createKey(name, normalizedLabels);
    const existing = timings.get(key);

    timings.set(key, {
        name,
        labels: normalizedLabels,
        count: (existing?.count ?? 0) + 1,
        total: (existing?.total ?? 0) + value,
        min: existing ? Math.min(existing.min, value) : value,
        max: existing ? Math.max(existing.max, value) : value,
    });
};

export const getMetricsSnapshot = () => ({
    collectedAt: new Date().toISOString(),
    counters: Array.from(counters.values()),
    gauges: Array.from(gauges.values()),
    timings: Array.from(timings.values()),
});

export const resetMetrics = (): void => {
    counters.clear();
    gauges.clear();
    timings.clear();
};

const formatLabels = (labels: MetricLabels): string => {
    const entries = Object.entries(labels);
    if (entries.length === 0) {
        return "";
    }

    return `{${entries
        .map(([key, value]) => `${key}="${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`)
        .join(",")}}`;
};

export const renderPrometheusMetrics = (): string => {
    const lines: string[] = [];
    const groupedCounters = new Map<string, Counter[]>();
    const groupedGauges = new Map<string, Gauge[]>();
    const groupedTimings = new Map<string, Timing[]>();

    counters.forEach((counter) => {
        groupedCounters.set(counter.name, [...(groupedCounters.get(counter.name) ?? []), counter]);
    });
    gauges.forEach((gauge) => {
        groupedGauges.set(gauge.name, [...(groupedGauges.get(gauge.name) ?? []), gauge]);
    });
    timings.forEach((timing) => {
        groupedTimings.set(timing.name, [...(groupedTimings.get(timing.name) ?? []), timing]);
    });

    groupedCounters.forEach((entries, name) => {
        lines.push(`# TYPE ${name} counter`);
        entries.forEach((entry) => {
            lines.push(`${name}${formatLabels(entry.labels)} ${entry.value}`);
        });
    });

    groupedGauges.forEach((entries, name) => {
        lines.push(`# TYPE ${name} gauge`);
        entries.forEach((entry) => {
            lines.push(`${name}${formatLabels(entry.labels)} ${entry.value}`);
        });
    });

    groupedTimings.forEach((entries, name) => {
        lines.push(`# TYPE ${name} summary`);
        entries.forEach((entry) => {
            const labels = formatLabels(entry.labels);
            lines.push(`${name}_count${labels} ${entry.count}`);
            lines.push(`${name}_sum${labels} ${entry.total}`);
            lines.push(`${name}_min${labels} ${entry.min}`);
            lines.push(`${name}_max${labels} ${entry.max}`);
        });
    });

    return lines.join("\n");
};
