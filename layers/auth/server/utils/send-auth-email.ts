import { Resend } from "resend";
import { emailLocale } from "../../shared/utils/email-locale";
import { claimEmailSend } from "./claim-email-send";

const messages = {
  verify: {
    en: { subject: "Confirm your email", text: "Open this link to confirm your email:" },
    pt: { subject: "Confirme seu e-mail", text: "Abra este link para confirmar seu e-mail:" },
  },
  reset: {
    en: { subject: "Reset your password", text: "Open this link to choose a new password:" },
    pt: { subject: "Redefina sua senha", text: "Abra este link para escolher uma nova senha:" },
  },
};

export async function sendAuthEmail(kind: keyof typeof messages, to: string, link: string) {
  if (!(await claimEmailSend(kind, to))) return;

  const { subject, text } = messages[kind][emailLocale(link)];
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.VERCEL) throw new Error("RESEND_API_KEY is not set");
    console.warn(`[email not sent] ${subject}: ${link}`);
    return;
  }

  const { error } = await new Resend(apiKey).emails.send({
    from: process.env.EMAIL_FROM || "Second Brain <onboarding@resend.dev>",
    to,
    subject,
    text: `${text}\n\n${link}`,
  });
  if (error) throw new Error(`Resend: ${error.message}`);
}
