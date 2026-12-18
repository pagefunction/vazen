import { getEvlogLogger } from "@orpc/evlog";
import type { RouterClient } from "@orpc/server";

import { protectedProcedure, publicProcedure } from "../orpc";

export const appRouter = {
  health: publicProcedure.handler(({ context }) => {
    const logger = getEvlogLogger(context);

    logger?.set({
      event: "orpc.health.test",
      route: "health",
      source: "orpc",
      test: true,
    });

    return { ok: true };
  }),
  privateData: protectedProcedure.handler(({ context }) => ({
    message: "This is private",
    user: context.user,
  })),
};

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<AppRouter>;
