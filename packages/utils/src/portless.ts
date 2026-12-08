// What :: portless sets PORTLESS_TAILSCALE_URL when it shares the dev server.
export const tailscaleHost = (): string | undefined => {
  const raw = process.env.PORTLESS_TAILSCALE_URL;

  return raw === undefined || raw === ""
    ? undefined
    : (URL.parse(raw)?.host ?? undefined);
};
