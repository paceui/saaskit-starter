import type { ErrorComponentProps } from "@tanstack/react-router";
import { RotateCcwIcon, TriangleAlertIcon } from "lucide-react";
import { useEffect } from "react";

import { captureException } from "@/lib/error-tracking.ts";

export const RouteError = ({ error, reset }: ErrorComponentProps) => {
    useEffect(() => {
        captureException(error, { boundary: "route" });
    }, [error]);

    return (
        <div className="bg-base-200/5 flex min-h-screen items-center justify-center p-6">
            <div className="card border-base-300 bg-base-100 max-w-md border">
                <div className="card-body items-center text-center">
                    <TriangleAlertIcon className="text-error size-10" />
                    <h1 className="text-xl font-semibold">Something went wrong</h1>
                    <p className="text-base-content/70 text-sm">
                        An unexpected error occurred. The issue has been logged and our team will look into it.
                    </p>
                    <button type="button" className="btn btn-primary mt-4 gap-2" onClick={reset}>
                        <RotateCcwIcon className="size-4" />
                        Try again
                    </button>
                </div>
            </div>
        </div>
    );
};
