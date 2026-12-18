import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { AppRouterClient } from "@repo/rpc/contract";

declare global {
  var $client: AppRouterClient | undefined;
}

const link = new RPCLink({
  origin: () => {
    if (typeof window === "undefined") {
      throw new TypeError("This link is not allowed on the server side.");
    }

    return window.location.origin;
  },
  url: "/api/rpc",
});

/**
 * Fall back to a browser client when no SSR client is registered.
 */
export const client: AppRouterClient =
  globalThis.$client ?? createORPCClient(link);
