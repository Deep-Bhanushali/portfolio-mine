/**
 * Obfuscated contact utilities to prevent automated web scrapers from harvesting
 * personal email and phone numbers from raw HTML and bundle strings.
 */

const OBFUSCATED_EMAIL = "YmhhbnVzaGFsaWRlZXAyNEBnbWFpbC5jb20=";
const OBFUSCATED_PHONE = "KzkxOTM1OTQ3MjI5MQ==";

export function decodeSecret(encoded: string): string {
  if (typeof window === "undefined") return "";
  try {
    return window.atob(encoded);
  } catch {
    return "";
  }
}

export function openMailer(subject?: string) {
  const email = decodeSecret(OBFUSCATED_EMAIL);
  if (!email) return;
  const url = subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;
  window.location.href = url;
}

export function openPhone() {
  const phone = decodeSecret(OBFUSCATED_PHONE);
  if (!phone) return;
  window.location.href = `tel:${phone}`;
}

export function getDecodedContact() {
  return {
    email: decodeSecret(OBFUSCATED_EMAIL),
    phone: decodeSecret(OBFUSCATED_PHONE),
  };
}

