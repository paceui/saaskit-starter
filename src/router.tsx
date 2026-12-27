import { createRouter } from "@tanstack/react-router";

import { initErrorTracking } from "@/lib/error-tracking.ts";

import { routeTree } from "./routeTree.gen";

initErrorTracking();

export const getRouter = () => {
    return createRouter({
        routeTree,
        scrollRestoration: true,
        defaultPreloadStaleTime: 0,
    });
};
