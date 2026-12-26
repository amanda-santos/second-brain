import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const emailSend = pgTable(
  "email_send",
  {
    key: text("key").notNull(),
    sentAt: timestamp("sent_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("email_send_key_idx").on(table.key)],
);
