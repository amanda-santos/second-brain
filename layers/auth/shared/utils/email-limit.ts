export const EMAIL_WINDOW_MS = 24 * 60 * 60 * 1000;
const COOLDOWN_MS = 60 * 1000;
const MAX_PER_WINDOW = 5;

export function canSendEmail(sentAt: Date[], now: Date) {
  const ages = sentAt.map((date) => now.getTime() - date.getTime());
  const recent = ages.filter((age) => age < EMAIL_WINDOW_MS);
  return recent.length < MAX_PER_WINDOW && recent.every((age) => age >= COOLDOWN_MS);
}
