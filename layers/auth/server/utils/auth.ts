import { waitUntil } from "@vercel/functions";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { bearer } from "better-auth/plugins";

function deploymentOrigins() {
  const { VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_BRANCH_URL, VERCEL_URL } = process.env;
  const hosts =
    VERCEL_ENV === "production"
      ? [VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL]
      : [VERCEL_BRANCH_URL, VERCEL_URL];
  return hosts.filter(Boolean).map((host) => `https://${host}`);
}

function createAuth() {
  const origins = deploymentOrigins();

  return betterAuth({
    baseURL: process.env.BETTER_AUTH_URL || origins[0] || "http://localhost:3000",
    trustedOrigins: origins,
    database: drizzleAdapter(useDb(), { provider: "pg" }),
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: ({ user, url }) => sendAuthEmail("reset", user.email, url),
    },
    emailVerification: {
      sendOnSignUp: true,
      sendOnSignIn: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: ({ user, url }) => sendAuthEmail("verify", user.email, url),
    },
    // In-memory counters do not survive across serverless instances.
    rateLimit: { storage: "database" },
    advanced: { backgroundTasks: { handler: waitUntil } },
    plugins: [bearer()],
  });
}

let auth: ReturnType<typeof createAuth> | undefined;

export function useAuth() {
  auth ??= createAuth();
  return auth;
}
