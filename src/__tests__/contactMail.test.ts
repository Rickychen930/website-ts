import nodemailer from "nodemailer";
import { sendContactNotification } from "../../backend/src/utils/mailer";

jest.mock("nodemailer", () => ({ createTransport: jest.fn() }));

const sendMail = jest.fn();
const form = {
  name: "Ada\r\nBcc: x@evil.test",
  email: "ada@example.com",
  message: "Hello, are you free next week?",
};

beforeEach(() => {
  sendMail.mockReset().mockResolvedValue({});
  (nodemailer.createTransport as jest.Mock).mockReturnValue({ sendMail });
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  delete process.env.CONTACT_NOTIFY_TO;
});

test("does nothing until SMTP credentials are set", async () => {
  expect(await sendContactNotification(form)).toBe(false);
  expect(sendMail).not.toHaveBeenCalled();
});

test("mails the owner, replying to the visitor, without header injection", async () => {
  process.env.SMTP_USER = "owner@example.com";
  process.env.SMTP_PASS = "test-only";

  expect(await sendContactNotification(form)).toBe(true);

  const mail = sendMail.mock.calls[0][0];
  expect(mail.to).toBe("owner@example.com");
  expect(mail.from).toBe("owner@example.com");
  expect(mail.replyTo.address).toBe("ada@example.com");
  expect(mail.subject).not.toMatch(/[\r\n]/);
  expect(mail.replyTo.name).not.toMatch(/[\r\n]/);
  expect(mail.text).toContain(form.message);
  expect(mail.html).toBeUndefined();
});
