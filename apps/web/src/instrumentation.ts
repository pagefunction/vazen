import { defineNodeInstrumentation } from "evlog/next/instrumentation";

export const { register, onRequestError } = defineNodeInstrumentation(
  async () => {
    const [evlog, { initSentry }, Sentry] = await Promise.all([
      import("@/lib/evlog"),
      import("@repo/telemetry/sentry/server"),
      import("@sentry/nextjs"),
    ]);

    return {
      async register() {
        await evlog.register();
        console.info("[instrumentation] evlog registered");

        await import("@/lib/orpc/server");

        initSentry();
        console.info("[instrumentation] sentry registered");
      },

      async onRequestError(error, request, context) {
        Sentry.captureRequestError(error, request, context);
        await evlog.onRequestError(error, request, context);
      },
    };
  }
);
