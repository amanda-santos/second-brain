import { describe, expect, it } from "vite-plus/test";
import { canSendEmail } from "../../layers/auth/shared/utils/email-limit";

const now = new Date("2026-01-02T12:00:00Z");
const secondsAgo = (seconds: number) => new Date(now.getTime() - seconds * 1000);

describe("email limit", () => {
  it("allows the first email", () => {
    expect(canSendEmail([], now)).toBe(true);
  });

  it("waits one minute between emails", () => {
    expect(canSendEmail([secondsAgo(59)], now)).toBe(false);
    expect(canSendEmail([secondsAgo(60)], now)).toBe(true);
  });

  it("stops at five emails a day", () => {
    const five = [100, 200, 300, 400, 500].map(secondsAgo);

    expect(canSendEmail(five.slice(1), now)).toBe(true);
    expect(canSendEmail(five, now)).toBe(false);
  });

  it("ignores emails older than a day", () => {
    const old = Array.from({ length: 5 }, () => secondsAgo(24 * 60 * 60));

    expect(canSendEmail(old, now)).toBe(true);
  });
});
