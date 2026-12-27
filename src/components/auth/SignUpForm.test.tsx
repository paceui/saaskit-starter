import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { SignUpForm } from "@/components/auth/SignUpForm.tsx";

const { captureExceptionMock, navigateMock, signUpEmailMock, toastSuccessMock } = vi.hoisted(() => ({
    captureExceptionMock: vi.fn(),
    navigateMock: vi.fn(),
    signUpEmailMock: vi.fn(),
    toastSuccessMock: vi.fn(),
}));

vi.mock("@tanstack/react-router", () => ({
    Link: ({ children, ...props }: { children: ReactNode; to: string }) => <a href={props.to}>{children}</a>,
    useNavigate: () => navigateMock,
}));

vi.mock("@/features/auth/client.ts", () => ({
    authClient: {
        signUp: {
            email: signUpEmailMock,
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
        error: vi.fn(),
        success: toastSuccessMock,
    },
}));

describe("SignUpForm", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("validates all required fields", async () => {
        const user = userEvent.setup();
        render(<SignUpForm />);

        await user.click(screen.getByRole("button", { name: /create an account/i }));

        expect(await screen.findByText("Name must be at least 4 characters long.")).toBeInTheDocument();
        expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
        expect(screen.getByText("Password must be at least 8 characters long.")).toBeInTheDocument();
        expect(signUpEmailMock).not.toHaveBeenCalled();
    });

    it("creates an account and navigates to sign in", async () => {
        signUpEmailMock.mockResolvedValue({
            data: { user: { id: "user-1", email: "jane@example.com" } },
            error: null,
        });

        const user = userEvent.setup();
        render(<SignUpForm />);

        await user.type(screen.getByPlaceholderText("Full Name"), "Jane Doe");
        await user.type(screen.getByLabelText("Email Address"), "jane@example.com");
        await user.type(screen.getByPlaceholderText("Password"), "password123");
        await user.click(screen.getByRole("button", { name: /create an account/i }));

        await waitFor(() => {
            expect(signUpEmailMock).toHaveBeenCalledWith({
                name: "Jane Doe",
                email: "jane@example.com",
                password: "password123",
            });
        });
        expect(toastSuccessMock).toHaveBeenCalledWith("You're all set! Please log in to get started.");
        await waitFor(() => {
            expect(navigateMock).toHaveBeenCalledWith({ to: "/sign-in" });
        });
    });
});
