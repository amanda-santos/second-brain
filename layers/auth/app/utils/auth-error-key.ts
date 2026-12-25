const keys: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "auth.error.credentials",
  EMAIL_NOT_VERIFIED: "auth.error.notVerified",
  PASSWORD_TOO_SHORT: "auth.error.passwordLength",
  PASSWORD_TOO_LONG: "auth.error.passwordLength",
  INVALID_TOKEN: "auth.error.invalidLink",
};

export function authErrorKey(error: { code?: string; status?: number }) {
  if (error.status === 429) return "auth.error.tooMany";
  return keys[error.code ?? ""] ?? "auth.error.generic";
}
