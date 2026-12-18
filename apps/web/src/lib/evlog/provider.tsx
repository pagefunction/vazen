"use client";
import { initLog, log } from "evlog/client";
import type { ReactNode } from "react";
import { useEffect } from "react";

export function LogProvider({
  children,
}: {
  children: React.ReactNode;
}): ReactNode {
  useEffect(() => {
    initLog({ service: "website", minLevel: "warn" });
    log.info({ action: "web_init", path: window.location.pathname });
  }, []);

  return children;
}
