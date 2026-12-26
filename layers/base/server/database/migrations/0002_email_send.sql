CREATE TABLE "email_send" (
	"key" text NOT NULL,
	"sent_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "email_send_key_idx" ON "email_send" USING btree ("key");