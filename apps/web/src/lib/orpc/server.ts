import { EVLOG_LOGGER_CONTEXT_SYMBOL } from "@orpc/evlog";
import { ORPCError, createRouterClient } from "@orpc/server";
import { createContext } from "@repo/rpc/context";
import type { Context } from "@repo/rpc/context";
import { appRouter } from "@repo/rpc/routers/index";
import { createRequestLogger } from "evlog";
import { headers } from "next/headers";
import { after } from "next/server";

globalThis.$client = createRouterClient(appRouter, {
  /**
   * Provide initial context if needed.
   *
   * Because this client instance is shared across all requests,
   * only include context that's safe to reuse globally.
   * For per-request context, use middleware context or pass a function as the initial context.
   */
  context: async () => {
    const ctx: Context = createContext({
      headers: await headers(),
    });
    return ctx;
  },
  interceptors: [
    async (options) => {
      const log = createRequestLogger({
        method: "RPC",
        path: options.path.join("."),
        waitUntil: (promise) => {
          after(promise);
        },
      });

      try {
        const result = await options.next({
          ...options,
          context: {
            ...options.context,
            [EVLOG_LOGGER_CONTEXT_SYMBOL]: log,
          },
        });

        log.emit();
        return result;
      } catch (error) {
        log.error(error instanceof Error ? error : String(error));

        if (
          error instanceof ORPCError &&
          error.code !== "INTERNAL_SERVER_ERROR"
        ) {
          log.setLevel("warn");
        }

        log.emit();
        throw error;
      }
    },
  ],
});
