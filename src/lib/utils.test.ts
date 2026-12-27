import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils.ts";

describe("cn", () => {
    it("merges class names and resolves Tailwind conflicts", () => {
        expect(cn("px-2 py-1", "px-4", null, undefined, "text-sm")).toBe("py-1 px-4 text-sm");
    });

    it("returns an empty string when no class names are provided", () => {
        expect(cn()).toBe("");
    });
});
