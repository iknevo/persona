import "server-only";
import nodemailer from "nodemailer";
import { env } from "@/env";
import { defaultLocale, localePath, locales, splitLocale, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill } from "@/i18n/format";
import { site } from "@/lib/site";

const transport = nodemailer.createTransport({
  service: "gmail",
  auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD },
});

/** The language of the page an address points to. */
function localeOf(address: string | null | undefined): Locale {
  const url = address ? URL.parse(address, env.BETTER_AUTH_URL) : null;
  return (url && splitLocale(url.pathname).locale) ?? defaultLocale;
}

const escapeHtml = (text: string) =>
  text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Never put anything the sender typed, such as their name, in these: anyone can sign up with
 * someone else's address, which would let them write part of an email to that person.
 */
async function send(to: string, locale: Locale, kind: keyof Dictionary["emails"], url: string) {
  const text = dictionaries[locale].emails[kind];
  const [subject, body, action, note] = [text.subject, text.body, text.action, text.note].map((line) =>
    fill(line, { site: site.name }),
  );
  const { dir, tag } = locales[locale];

  await transport.sendMail({
    from: { name: site.name, address: env.GMAIL_USER },
    to,
    subject,
    text: `${body}\n\n${action}: ${url}\n\n${note}`,
    html: `<!doctype html>
<html lang="${tag}" dir="${dir}">
  <body style="margin:0;padding:24px;background:#1a1c2c;font-family:Arial,sans-serif">
    <div dir="${dir}" style="max-width:480px;margin:0 auto;padding:24px;background:#333c57;color:#f4f4f4;border:2px solid #000">
      <h1 style="margin:0 0 16px;font-size:24px">${escapeHtml(site.name)}</h1>
      <p style="margin:0 0 24px;font-size:16px;line-height:1.6">${escapeHtml(body)}</p>
      <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 24px;background:#41a6f6;color:#1a1c2c;border:2px solid #000;font-weight:bold;text-decoration:none">${escapeHtml(action)}</a>
      <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#c5cde0">${escapeHtml(note)}</p>
    </div>
  </body>
</html>`,
  });
}

/** `url` is Better Auth's link. Its callbackURL is a page here, in the reader's language. */
export function sendVerificationEmail(to: string, url: string) {
  return send(to, localeOf(new URL(url).searchParams.get("callbackURL")), "verify", url);
}

/** Sent when someone signs up with an address that has an account, so only its owner finds out. */
export function sendExistingAccountEmail(to: string, page: string | null | undefined) {
  const locale = localeOf(page);
  return send(to, locale, "existing", new URL(localePath(locale, "/sign-in"), env.BETTER_AUTH_URL).href);
}
