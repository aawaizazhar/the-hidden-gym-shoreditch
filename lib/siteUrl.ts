export function getSiteUrl(): string {
  const rawUrl = process.env.APP_URL?.trim();
  if (rawUrl && /^https?:\/\//i.test(rawUrl)) {
    try {
      const parsed = new URL(rawUrl);
      return parsed.origin;
    } catch {
      return 'http://localhost:3000';
    }
  }
  return 'http://localhost:3000';
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}
