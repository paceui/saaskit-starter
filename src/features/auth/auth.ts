import { betterAuth } from "better-auth";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import Database from "better-sqlite3";

import { getLogLevel, logger } from "@/lib/logger.ts";

const authLogger = logger.child("auth");

export const auth = betterAuth({
    database: new Database(process.env.DATABASE_PATH ?? "./sqlite.db"),
    baseURL: process.env.BASE_URL,
    logger: {
        level: getLogLevel(),
        log: (level, message, ...args) => {
            authLogger[level](message, args.length > 0 ? { args } : undefined);
        },
    },
    emailAndPassword: {
        enabled: true,
    },
    plugins: [tanstackStartCookies()],
});
