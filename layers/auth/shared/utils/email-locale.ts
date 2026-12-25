export function emailLocale(link: string): "en" | "pt" {
  const callback = new URL(link).searchParams.get("callbackURL") ?? "";
  const path = new URL(callback, link).pathname;
  return path === "/pt" || path.startsWith("/pt/") ? "pt" : "en";
}
