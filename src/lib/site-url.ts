const LOCAL_URL = "http://localhost:3000";

function normaliseUrl(value: string) {
  const trimmed = value.trim().replace(/\/$/, "");
  if (!trimmed) return LOCAL_URL;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function getSiteUrl() {
  const candidate =
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    LOCAL_URL;

  try {
    return new URL(normaliseUrl(candidate)).toString().replace(/\/$/, "");
  } catch {
    return LOCAL_URL;
  }
}
