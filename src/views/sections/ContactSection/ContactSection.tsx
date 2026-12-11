import React, { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { PillLink } from "@/components/ui/PillLink/PillLink";
import { CUTOUT_SRC } from "@/data/home";
import { contactService } from "@/services/ContactService";
import { useProfile } from "@/contexts";
import { WORK_RIGHTS } from "@/config/site-defaults";
import { RevealWords } from "@/components/motion/RevealWords/RevealWords";
import styles from "./ContactSection.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export const ContactSection: React.FC = () => {
  const { profile } = useProfile();
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const email =
    profile?.contacts?.find((c) => c.type === "email")?.value ??
    "rickychen930@gmail.com";
  const socials = (profile?.contacts ?? []).filter((c) =>
    ["github", "linkedin", "website"].includes(c.type),
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await contactService.submitContactForm(form);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className={styles.section}
      aria-label="Contact"
      data-section="contact"
    >
      <div className={`${styles.panel} band-ink`}>
        <h2 className={styles.heading}>
          <RevealWords>
            Your next hire starts with <em>one short email.</em>
          </RevealWords>
        </h2>
        <p className={styles.sub}>{WORK_RIGHTS.detail}</p>

        <div className={styles.actions}>
          <PillLink href={`mailto:${email}`}>Write to me</PillLink>
          <Button
            variant="ghost"
            onClick={() => setFormOpen((v) => !v)}
            aria-expanded={formOpen}
            aria-controls="contact-form"
          >
            {formOpen ? "Close form" : "Leave a message"}
          </Button>
        </div>

        {formOpen && (
          <form id="contact-form" className={styles.form} onSubmit={submit}>
            {status === "sent" ? (
              <p className={styles.success} role="status">
                Message received — I’ll reply soon.
              </p>
            ) : (
              <div className={styles.fields}>
                <label className={styles.field}>
                  <span>Name</span>
                  <input
                    type="text"
                    value={form.name}
                    autoComplete="name"
                    maxLength={100}
                    required
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </label>
                <label className={styles.field}>
                  <span>Email</span>
                  <input
                    type="email"
                    value={form.email}
                    autoComplete="email"
                    maxLength={200}
                    required
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                  />
                </label>
                <label className={`${styles.field} ${styles.fieldWide}`}>
                  <span>Message</span>
                  <textarea
                    rows={4}
                    value={form.message}
                    maxLength={2000}
                    required
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </label>
                <div className={styles.formFoot}>
                  {status === "error" && (
                    <p className={styles.error} role="alert">
                      Something went wrong — please email directly.
                    </p>
                  )}
                  <Button
                    type="submit"
                    variant="inverse"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send message →"}
                  </Button>
                </div>
              </div>
            )}
          </form>
        )}

        <div className={styles.foot}>
          <button
            type="button"
            className={styles.email}
            onClick={copyEmail}
            aria-label={`Copy email address ${email}`}
          >
            {email}
            <span aria-live="polite">{copied ? "Copied ✓" : "Copy"}</span>
          </button>
          <ul className={styles.socials}>
            {socials.map((c) => (
              <li key={c.id}>
                <a href={c.value} target="_blank" rel="noopener noreferrer">
                  {c.label || c.type} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.portrait}>
        <img
          src={CUTOUT_SRC}
          alt=""
          width={1249}
          height={1600}
          loading="lazy"
        />
      </div>
    </section>
  );
};
