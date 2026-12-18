import { toLoggerConfig, toMiddlewareOptions } from "evlog";
import { createEvlog } from "evlog/next";
import { createInstrumentation } from "evlog/next/instrumentation/create";

import config from "@/evlog.config";

export const { withEvlog, useLogger, log, createError } = createEvlog(config);

export const { register, onRequestError } = createInstrumentation(
  toLoggerConfig(config)
);

export const evlogMiddlewareOptions = toMiddlewareOptions(config);
