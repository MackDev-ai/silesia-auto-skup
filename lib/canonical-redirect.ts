export function canonicalRedirectLocation(
  requestUrl: string,
  canonicalSiteUrl: string,
  cloudflareVisitor: string | null = null,
) {
  if (!canonicalSiteUrl) return null;

  try {
    const requested = new URL(requestUrl);
    const canonical = new URL(canonicalSiteUrl);
    const visitorScheme = cloudflareVisitorScheme(cloudflareVisitor);
    const requestedHostname = requested.hostname.toLowerCase();
    const canonicalHostname = canonical.hostname.toLowerCase();
    const allowedHostnames = new Set([
      canonicalHostname,
      `www.${canonicalHostname}`,
    ]);

    if (!allowedHostnames.has(requestedHostname)) return null;
    if (
      (visitorScheme ?? requested.protocol.replace(':', '')) ===
        canonical.protocol.replace(':', '') &&
      requested.host.toLowerCase() === canonical.host.toLowerCase()
    ) {
      return null;
    }

    requested.protocol = canonical.protocol;
    requested.host = canonical.host;
    return requested.toString();
  } catch {
    return null;
  }
}

function cloudflareVisitorScheme(value: string | null) {
  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as { scheme?: unknown };
    return parsed.scheme === 'http' || parsed.scheme === 'https'
      ? parsed.scheme
      : null;
  } catch {
    return null;
  }
}
