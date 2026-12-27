import { describe, expect, it } from "vitest";

import { signInSchema, signUpSchema } from "@/features/auth/schemas.ts";

describe("signInSchema", () => {
    it("accepts valid credentials", () => {
        const result = signInSchema.safeParse({
            email: "user@example.com",
            password: "password123",
        });

        expect(result.success).toBe(true);
    });

    it("rejects invalid email addresses", () => {
        const result = signInSchema.safeParse({
            email: "not-an-email",
            password: "password123",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe("Please enter a valid email address.");
        }
    });

    it("rejects passwords shorter than 8 characters", () => {
        const result = signInSchema.safeParse({
            email: "user@example.com",
            password: "short",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe("Password must be at least 8 characters long.");
        }
    });
});

describe("signUpSchema", () => {
    it("accepts and trims valid sign up values", () => {
        const result = signUpSchema.safeParse({
            name: "  Jane Doe  ",
            email: "jane@example.com",
            password: " password123 ",
        });

        expect(result.success).toBe(true);
        if (result.success) {
            expect(result.data.name).toBe("Jane Doe");
            expect(result.data.password).toBe("password123");
        }
    });

    it("rejects names shorter than 4 characters", () => {
        const result = signUpSchema.safeParse({
            name: "Jo",
            email: "jane@example.com",
            password: "password123",
        });

        expect(result.success).toBe(false);
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe("Name must be at least 4 characters long.");
        }
    });
});
