import { describe, expect, it } from "vite-plus/test";
import { emailLocale } from "../../layers/auth/shared/utils/email-locale";

const base = "https://app.test/api/auth/verify-email?token=abc";

describe("email locale", () => {
  it.each([
    ["%2Faccount", "en"],
    ["%2Fpt%2Faccount", "pt"],
    ["%2Fpt", "pt"],
    ["%2Fptx", "en"],
  ])("reads the language from callbackURL %s", (callback, locale) => {
    expect(emailLocale(`${base}&callbackURL=${callback}`)).toBe(locale);
  });

  it("defaults to English without a callbackURL", () => {
    expect(emailLocale(base)).toBe("en");
  });
});
