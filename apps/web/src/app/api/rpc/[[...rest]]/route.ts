import { EvlogHandlerPlugin } from "@orpc/evlog";
import { RPCHandler } from "@orpc/server/fetch";
import { createContext } from "@repo/rpc/context";
import type { Context } from "@repo/rpc/context";
import { appRouter } from "@repo/rpc/routers/index";
import { after } from "next/server";

import { evlogMiddlewareOptions } from "@/lib/evlog";

const handler = new RPCHandler<Context>(appRouter, {
  plugins: [
    new EvlogHandlerPlugin({
      ...evlogMiddlewareOptions,
      logAbort: true,
      waitUntil: (promise) => {
        after(promise);
      },
    }),
  ],
});

async function handleRequest(request: Request) {
  const context: Context = createContext({
    headers: request.headers,
  });

  const { matched, response } = await handler.handle(request, {
    prefix: "/api/rpc",
    context,
  });

  return matched ? response : new Response("Not Found", { status: 404 });
}

// Why :: RPCHandler rejects safe methods by default; exporting GET/HEAD here would only widen the route surface.
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
