import type { Metadata } from "next";
import { env } from "@/env";
import { fill, formatDate, formatNumber } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { RESTORE_DAYS } from "@/lib/account";
import { site } from "@/lib/site";

/** Change this whenever the policy changes. */
const UPDATED = Date.UTC(2026, 11, 29);

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.common.privacy };
}

export default async function PrivacyPage() {
  const { locale, t } = await getI18n();
  const { privacy } = t;
  const values = {
    site: site.name,
    days: formatNumber(locale, RESTORE_DAYS),
    date: formatDate(locale, UPDATED, "UTC"),
  };
  const [beforeEmail, afterEmail] = privacy.contactEmail.split("{email}");

  return (
    <article className="mx-auto w-full max-w-2xl space-y-8">
      <header className="space-y-3">
        <h1 className="pixel-heading text-5xl">{t.ui.common.privacy}</h1>
        <p className="text-sm text-muted-foreground">{fill(privacy.updated, values)}</p>
        <p className="text-lg text-pretty">{fill(privacy.intro, values)}</p>
      </header>
      {privacy.sections.map(({ heading, body }) => (
        <section key={heading} className="space-y-3">
          <h2 className="pixel-heading text-3xl">{heading}</h2>
          {body.map((paragraph) => (
            <p key={paragraph} className="text-pretty">
              {fill(paragraph, values)}
            </p>
          ))}
        </section>
      ))}
      <section className="space-y-3">
        <h2 className="pixel-heading text-3xl">{privacy.contactHeading}</h2>
        {env.CONTACT_EMAIL ? (
          <p>
            {beforeEmail}
            <a href={`mailto:${env.CONTACT_EMAIL}`} dir="ltr" className="underline underline-offset-4">
              {env.CONTACT_EMAIL}
            </a>
            {afterEmail}
          </p>
        ) : (
          <p>{privacy.contactReply}</p>
        )}
      </section>
    </article>
  );
}
