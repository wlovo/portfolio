/**
 * Chrome enables an origin trial from an `Origin-Trial` response header or a
 * `<meta http-equiv="origin-trial">` tag. Next's `metadata.other` renders
 * `<meta name=...>`, which Chrome ignores, so the token goes in a header.
 *
 * WEBMCP_ORIGIN_TRIAL_TOKEN may hold several tokens separated by commas or
 * whitespace (one per origin: production is https://wlovo.vercel.app, and the
 * project's own .vercel.app address needs its own token).
 * Chrome ignores tokens issued for other origins.
 */
export function originTrialHeaders(value: string | undefined): { key: string; value: string }[] {
  const tokens = (value ?? "").split(/[\s,]+/).filter(Boolean);
  return tokens.map((token) => ({ key: "Origin-Trial", value: token }));
}
