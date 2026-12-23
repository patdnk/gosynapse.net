/**
 * Consumer mailbox domains. A request from one of these is still allowed, but
 * the email subject says so, because a work address helps us confirm who is asking.
 * Only the whole domain counts: "gmail.com.example.org" is not free.
 */
const FREE_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "hotmail.co.uk",
  "live.com",
  "live.co.uk",
  "msn.com",
  "yahoo.com",
  "yahoo.co.uk",
  "ymail.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "gmx.com",
  "gmx.net",
  "mail.com",
  "zoho.com",
  "yandex.com",
  "btinternet.com",
  "sky.com",
  "virginmedia.com",
]);

export function isFreeEmail(email: string): boolean {
  const at = email.lastIndexOf("@");
  if (at < 0) return false;
  return FREE_DOMAINS.has(email.slice(at + 1).trim().toLowerCase());
}
