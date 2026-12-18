import type { EvlogLoggerContext } from "@orpc/evlog";
import { db } from "@repo/db";

export function createContext(options: { headers: Headers }) {
  return {
    ...options,
    db,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>> &
  EvlogLoggerContext;
