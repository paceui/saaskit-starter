import { Link } from "@tanstack/react-router";
import { ArrowLeftIcon } from "lucide-react";

export const RouteNotFound = () => {
    return (
        <div className="bg-base-200/5 flex min-h-screen items-center justify-center p-6">
            <div className="card border-base-300 bg-base-100 max-w-md border">
                <div className="card-body items-center text-center">
                    <p className="text-primary text-5xl font-bold">404</p>
                    <h1 className="text-xl font-semibold">Page not found</h1>
                    <p className="text-base-content/70 text-sm">The page you are looking for does not exist.</p>
                    <Link to="/" className="btn btn-primary mt-4 gap-2">
                        <ArrowLeftIcon className="size-4" />
                        Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
};
