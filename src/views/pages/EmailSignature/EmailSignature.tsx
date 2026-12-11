import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useProfile } from "@/contexts";
import { useSEO } from "@/hooks/useSEO";
import styles from "./EmailSignature.module.css";

/* Mail apps ignore stylesheets and CSS variables, so the signature itself is
   styled inline with literal colours. */
const INK = "#111111";
const SOFT = "#444444";
const MUTED = "#777777";
const link: React.CSSProperties = { color: SOFT, textDecoration: "none" };
const strongLink: React.CSSProperties = { color: INK, fontWeight: "bold" };

const SEO = {
  title: "Email signature — Ricky Chen",
  description: "Email signature for Ricky Chen.",
};

export const EmailSignature: React.FC = () => {
  const { profile } = useProfile();
  const signature = useRef<HTMLTableElement>(null);
  const [status, setStatus] = useState("");

  useSEO(SEO);

  // A utility page: keep it out of search results
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const before = meta?.content;
    if (meta) meta.content = "noindex";
    return () => {
      if (meta && before) meta.content = before;
    };
  }, []);

  const contact = (type: string) =>
    profile?.contacts?.find((c) => c.type === type)?.value ?? "";
  const email = contact("email");
  const phone = contact("phone");

  const copy = async () => {
    const node = signature.current;
    if (!node) return;
    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([node.outerHTML], { type: "text/html" }),
          "text/plain": new Blob([node.innerText], { type: "text/plain" }),
        }),
      ]);
      setStatus("Copied. Paste it into your mail app's signature box.");
    } catch {
      window.getSelection()?.selectAllChildren(node);
      setStatus("Selected. Press Cmd+C or Ctrl+C to copy.");
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Email signature</h1>

      <div className={styles.preview}>
        <table
          ref={signature}
          cellPadding={0}
          cellSpacing={0}
          role="presentation"
          style={{
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: "13px",
            lineHeight: 1.6,
            color: SOFT,
          }}
        >
          <tbody>
            <tr>
              <td style={{ borderLeft: `3px solid ${INK}`, paddingLeft: 14 }}>
                <div
                  style={{ fontSize: "18px", fontWeight: "bold", color: INK }}
                >
                  {profile?.name}
                </div>
                <div style={{ color: INK }}>{profile?.title}</div>
                <div style={{ color: MUTED }}>
                  Master of AI candidate, UTS · {profile?.location}
                </div>
                <div style={{ paddingTop: 8 }}>
                  <a href={`tel:${phone}`} style={link}>
                    {phone.replace(
                      /^(\+61)(\d{3})(\d{3})(\d{3})$/,
                      "$1 $2 $3 $4",
                    )}
                  </a>
                  {" | "}
                  <a href={`mailto:${email}`} style={link}>
                    {email}
                  </a>
                </div>
                <div>
                  <a href="https://rickychen930.cloud" style={strongLink}>
                    rickychen930.cloud
                  </a>
                  {" | "}
                  <a href={contact("linkedin")} style={{ color: INK }}>
                    LinkedIn
                  </a>
                  {" | "}
                  <a href={contact("github")} style={{ color: INK }}>
                    GitHub
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <Button onClick={copy}>Copy signature</Button>
      <p className={styles.status} role="status">
        {status}
      </p>
    </div>
  );
};
