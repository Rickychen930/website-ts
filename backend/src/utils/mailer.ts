/**
 * Emails the site owner about a contact form message (SMTP).
 * Off until SMTP_USER and SMTP_PASS are set; the message is stored either way.
 */

import nodemailer from "nodemailer";

export interface ContactMail {
  name: string;
  email: string;
  message: string;
}

const oneLine = (value: string): string => value.replace(/\s+/g, " ").trim();

export async function sendContactNotification({
  name,
  email,
  message,
}: ContactMail): Promise<boolean> {
  // Read at call time: .env is loaded after this module is imported
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return false;

  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });

  const sender = oneLine(name);
  await transport.sendMail({
    from: user,
    to: process.env.CONTACT_NOTIFY_TO?.trim() || user,
    replyTo: { name: sender, address: email },
    subject: `Website message from ${sender}`,
    text: `From: ${sender} <${email}>\n\n${message}`,
  });
  return true;
}
