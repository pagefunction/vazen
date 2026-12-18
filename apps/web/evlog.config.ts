import { defineEvlog } from "evlog";
import { createAxiomDrain } from "evlog/axiom";
import { createFsDrain } from "evlog/fs";

import { ENV } from "./env";

const isDev = ENV.APP_ENV === "development";

export default defineEvlog({
  service: "website",
  pretty: isDev,
  drain: isDev
    ? createFsDrain()
    : createAxiomDrain({
        apiKey: ENV.AXIOM_API_KEY,
        dataset: ENV.AXIOM_DATASET,
      }),
  sampling: {
    rates: { info: 20, warn: 50, debug: 5, error: 100 },
    keep: [{ status: 400 }, { duration: 1500 }],
  },
});
