import { createHash } from "node:crypto";
import { and, eq, lt, sql } from "drizzle-orm";
import { emailSend } from "../../../base/server/database/schema";
import { canSendEmail, EMAIL_WINDOW_MS } from "../../shared/utils/email-limit";

export function claimEmailSend(kind: string, to: string) {
  const key = createHash("sha256").update(`${kind}:${to.toLowerCase()}`).digest("hex");

  return useDb().transaction(async (tx) => {
    // Concurrent requests for one address would otherwise all pass the check.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`);

    const now = new Date();
    await tx
      .delete(emailSend)
      .where(
        and(
          eq(emailSend.key, key),
          lt(emailSend.sentAt, new Date(now.getTime() - EMAIL_WINDOW_MS)),
        ),
      );
    const rows = await tx.select().from(emailSend).where(eq(emailSend.key, key));
    const sentAt = rows.map((row) => row.sentAt);
    if (!canSendEmail(sentAt, now)) return false;

    await tx.insert(emailSend).values({ key, sentAt: now });
    return true;
  });
}
