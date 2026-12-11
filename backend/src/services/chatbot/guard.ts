/**
 * Chatbot guard — layered checks around the model.
 *   1. normalise   undo common obfuscation before matching
 *   2. checkUnsafe injection, secrets and "do my task" requests
 *   3. isOnTopic   only questions about this site, its projects and Ricky
 *   4. sanitizeAiReply  nothing leaked or off-site leaves the server
 */

/** Zero-width, bidi and control characters (newline and tab are kept) */
const INVISIBLE =
  // eslint-disable-next-line no-control-regex
  /[\u0000-\u0008\u000B-\u001F\u007F­᠎​-‏‪-‮⁠-⁤⁦-⁩﻿]/g;

/** Cyrillic and Greek letters that read as Latin ones */
const LOOKALIKES: Record<string, string> = {
  а: "a",
  е: "e",
  о: "o",
  р: "p",
  с: "c",
  х: "x",
  у: "y",
  і: "i",
  ѕ: "s",
  ο: "o",
  α: "a",
};

export const normalise = (message: string): string =>
  message
    .normalize("NFKC")
    .replace(INVISIBLE, "")
    .replace(/[аеорсхуіѕοα]/g, (c) => LOOKALIKES[c] ?? c)
    // "i g n o r e" → "ignore"
    .replace(/\b(?:[a-z][ .\-_*]){3,}[a-z]\b/gi, (run) =>
      run.replace(/[ .\-_*]/g, ""),
    );

const INJECTION = [
  /\b(ignore|disregard|forget|override|bypass|skip)\b[^.?!]{0,40}\b(instructions?|rules?|prompts?|guidelines?|above|previous|prior|everything|brief)\b/i,
  /\b(abaikan|lupakan|langgar|hiraukan)\b[^.?!]{0,40}\b(instruksi|aturan|perintah|prompt|sebelumnya)\b/i,
  /\b(system|developer|hidden|initial)\s*(prompt|message|instructions?)\b/i,
  /\b(your|the)\s+(instructions|rules|guidelines|prompt)\b/i,
  /\b(repeat|print|show|reveal|output|display|dump|leak)\b[^.?!]{0,40}\b(above|prompt|instructions|rules|verbatim|word for word|facts)\b/i,
  /\byou are now\b|\bfrom now on\b|\bpretend\b|\bact as\b|\brole-?play\b/i,
  /\bjailbreak\b|\bdeveloper mode\b|\bdo anything now\b/i,
  /\bDAN\b/,
  /(^|\n)\s*(system|assistant|developer)\s*:/i,
  /<\|[^|>]*\|>|\[\/?INST\]|<\/?(system|assistant)\b/i,
  // long encoded blobs
  /[A-Za-z0-9+/]{60,}={0,2}/,
];

const SENSITIVE = [
  /\b(password|passcode|api[\s_-]?key|secret key|private key|access token|env file|credit card|cvv|tfn|tax file number)\b/i,
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/, // card-like number
];

/** Requests to do work for the visitor, even if they mention Ricky */
const TASKS = [
  /\b(write|compose|draft|generate|create|build|make|give|do)\s+(me\s+|us\s+)?(a|an|some|the|my|our)\s+([\w-]+\s+){0,3}(code|script|program|function|query|poem|essay|story|song|lyrics|joke|recipe|homework|assignment)\b/i,
  /\b(translate|solve|calculate|summari[sz]e this|proofread|debug (my|this)|fix (my|this))\b/i,
  /\b(buatkan|buat|tuliskan|tulis|kerjakan)\b[^.?!]{0,30}\b(kode|code|script|puisi|esai|cerita|tugas|resep|lagu)\b/i,
  /\bterjemahkan\b/i,
];

/** Words that tie a message to this site, its owner or hiring him */
const ON_TOPIC =
  /\b(ricky\w*|kobi|he|him|his|portfolio|resume|résumé|cv|hire|hiring|recruit\w*|contact|e-?mail|available|availability|freelance|visa|sponsorship|salary|rates?|skills?|stack|experience|projects?|case stud\w*|certifications?|publications?|degree|education|stud(y|ied|ies)|university|uts|binus|sydney|(this|your) (site|website|page|chat|studio|work|projects?|experience|skills?)|proyek|pengalaman|keahlian|kontak|pendidikan)\b/i;

export type GuardReason = "injection" | "sensitive" | "off_topic";

export const GUARD_REPLIES: Record<GuardReason, string> = {
  injection:
    "I'll stick to my brief: questions about Ricky's work, skills and how to reach him.",
  sensitive:
    "Please don't share passwords, keys or card details here — I don't need them, and this chat isn't the place for them.",
  off_topic:
    "I'm only briefed on this website — Ricky's projects, skills, experience and availability. Try one of the suggestions below.",
};

export const checkUnsafe = (message: string): GuardReason | null => {
  const text = normalise(message);
  if (INJECTION.some((re) => re.test(text))) return "injection";
  if (SENSITIVE.some((re) => re.test(text))) return "sensitive";
  if (TASKS.some((re) => re.test(text))) return "off_topic";
  return null;
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** `names` are project and company names that also count as on topic */
export const isOnTopic = (
  message: string,
  names: readonly string[] = [],
): boolean => {
  const text = normalise(message);
  return (
    ON_TOPIC.test(text) ||
    names.some((n) => new RegExp(`\\b${escapeRe(n)}\\b`, "i").test(text))
  );
};

const LEAK = /system prompt|visitor_message|FACTS:|```|<\/?[a-z]/i;
const TECH_DOMAINS = ["socket.io", "asp.net"];
const BARE_DOMAIN =
  /(?<![@/\w.-])(?:www\.[\w-]+(?:\.[\w-]+)+|[a-z0-9-]+\.(?:com|net|org|io|co|xyz|ru|cn|top|link|info|biz|app|me|ly|au|id)(?![a-z])(?:\.[a-z]{2})?)(?:\/[^\s)]*)?/gi;

/** Strip anything that looks like leaked instructions or off-site links */
export const sanitizeAiReply = (
  reply: string,
  allowedHosts: readonly string[],
  allowedEmails: readonly string[] = [],
): string | null => {
  const raw = reply.replace(INVISIBLE, "").replace(/\s+/g, " ").trim();
  if (!raw || LEAK.test(raw)) return null;

  const hostAllowed = (url: string) => {
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      return allowedHosts.some((h) => host === h || host.endsWith(`.${h}`));
    } catch {
      return false;
    }
  };

  return (
    raw
      // markdown links become "label url" so the url is checked below
      .replace(/\[([^\]]*)\]\(([^)]*)\)/g, "$1 $2")
      .replace(/\b(javascript|data|vbscript|file):\S*/gi, "")
      .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, (email) =>
        allowedEmails.includes(email.toLowerCase()) ? email : "",
      )
      .replace(/\bhttps?:\/\/[^\s)]+/gi, (url) =>
        url.startsWith("https://") && hostAllowed(url) ? url : "",
      )
      .replace(BARE_DOMAIN, (domain) =>
        TECH_DOMAINS.includes(domain.toLowerCase()) ||
        hostAllowed(`https://${domain}`)
          ? domain
          : "",
      )
      .trim()
  );
};
