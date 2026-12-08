export function publicAssetUrl(url: string): string {
  if (/^[a-z][a-z\d+.-]*:/i.test(url) || url.startsWith('//')) return url;

  return `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`;
}
