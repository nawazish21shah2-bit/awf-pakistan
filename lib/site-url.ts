/**
 * Canonical public site origin without trailing slash.
 * Defaults to https://www.arrahmanwelfare.org and upgrades the redirecting
 * apex domain if NEXT_PUBLIC_SITE_URL still uses the non-www address.
 */
export function getSiteUrl(): string {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "")
    .trim()
    .replace(/\/+$/, "");

  if (
    !configured ||
    configured === "https://arrahmanwelfare.org" ||
    configured === "http://arrahmanwelfare.org"
  ) {
    return "https://www.arrahmanwelfare.org";
  }

  return configured;
}
