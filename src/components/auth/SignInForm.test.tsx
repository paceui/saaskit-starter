import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SignInForm } from "@/components/auth/SignInForm.tsx";

const { captureExceptionMock, navigateMock, signInEmailMock, toastErrorMock } = vi.hoisted(() => ({
    captureExceptionMock: vi.fn(),
    navigateMock: vi.fn(),
    signInEmailMock: vi.fn(),
    toastErrorMock: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
    Link: ({ children, ...props }: { children: ReactNode; to: string }) => <a href={props.to}>{children}</a>,
    useNavigate: () => navigateMock,
}));

vi.mock("@/features/auth/client.ts", () => ({
    authClient: {
        signIn: {
            email: signInEmailMock,
        },
    },
}));

vi.mock("@/lib/error-tracking.ts", () => ({
    captureException: captureExceptionMock,
}));

vi.mock("@/lib/logger.ts", () => {
    const log = {
        debug: vi.fn(),
        info: vi.fn(),
        warn: vi.fn(),
        error: vi.fn(),
        child: () => log,
    };
    return { logger: log };
});

vi.mock("sonner", () => ({
    toast: {
        error: toastErrorMock,
        success: vi.fn(),
    },
}));

describe("SignInForm", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("validates empty fields before submitting", async () => {
        const user = userEvent.setup();
        render(<SignInForm />);

        await user.click(screen.getByRole("button", { name: /sign in/i }));

        expect(await screen.findByText("Please enter a valid email address.")).toBeInTheDocument();
        expect(screen.getByText("Password must be at least 8 characters long.")).toBeInTheDocument();
        expect(signInEmailMock).not.toHaveBeenCalled();
    });

    it("submits valid credentials and redirects to the dashboard", async () => {
        signInEmailMock.mockResolvedValue({
            data: { user: { id: "user-1", email: "user@example.com" } },
            error: null,
        });

        const user = userEvent.setup();
        render(<SignInForm />);

        await user.type(screen.getByLabelText("Email Address"), "user@example.com");
        await user.type(screen.getByPlaceholderText("Password"), "password123");
        await user.click(screen.getByRole("button", { name: /sign in/i }));

        await waitFor(() => {
            expect(signInEmailMock).toHaveBeenCalledWith({
                email: "user@example.com",
                password: "password123",
            });
        });
        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith({ to: "/page" });
        });
    });

    it("tracks failed sign in attempts", async () => {
        signInEmailMock.mockResolvedValue({
            data: null,
            error: {
                code: "INVALID_EMAIL",
                message: "Invalid email",
                status: 400,
                statusText: "Bad Request",
            },
        });

        const user = userEvent.setup();
        render(<SignInForm />);

        await user.type(screen.getByLabelText("Email Address"), "user@example.com");
        await user.type(screen.getByPlaceholderText("Password"), "password123");
        await user.click(screen.getByRole("button", { name: /sign in/i }));

        expect(await screen.findByText("Invalid email")).toBeInTheDocument();
        expect(captureExceptionMock).toHaveBeenCalled();
    });
});
