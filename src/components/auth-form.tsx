"use client";

import Link from "next/link";
import { Github } from "pixelarticons/react";
import { useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/client";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { fill, formatNumber } from "@/i18n/format";
import { RESTORE_DAYS } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { hardNavigate } from "@/lib/navigation";
import { PixelWindow } from "./pixel/window";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { VerifyEmail } from "./verify-email";

type AuthError = { code?: string; status?: number };

function errorMessage(error: AuthError, auth: Dictionary["ui"]["auth"]): string {
  if (error.status === 429) return auth.errorRate;
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return auth.errorCredentials;
    case "INVALID_EMAIL":
      return auth.errorEmail;
    case "PASSWORD_TOO_SHORT":
      return auth.errorShort;
    case "PASSWORD_TOO_LONG":
      return auth.errorLong;
    default:
      return auth.errorGeneric;
  }
}

export function AuthForm({
  mode,
  returnTo,
  failed,
  notice,
}: {
  mode: "sign-in" | "sign-up";
  returnTo: string;
  failed?: "provider" | "link";
  notice?: "deleted" | "erased";
}) {
  const { locale, t, href } = useI18n();
  const { auth } = t.ui;
  const isSignUp = mode === "sign-up";
  const query = `?next=${encodeURIComponent(returnTo)}`;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(
    failed === "link" ? auth.errorLink : failed === "provider" ? auth.errorProvider : "",
  );
  // The address waiting to be confirmed, if any.
  const [unverified, setUnverified] = useState<string | null>(null);
  // Where the link in the email leads: this page sends people on once they are signed in, and shows
  // the error if the link did not work.
  const verifiedURL = `${href("/sign-in")}${query}`;

  /** Runs one sign-in request, and shows its error if it fails. */
  async function attempt(request: () => Promise<{ error: AuthError | null }>) {
    setPending(true);
    setError("");
    const { error } = await request().catch(() => ({ error: {} as AuthError }));
    if (error) {
      setPending(false);
      if (error.code !== "EMAIL_NOT_VERIFIED") setError(errorMessage(error, auth));
    }
    return error;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const failure = await attempt(() =>
      isSignUp
        ? authClient.signUp.email({
            name: String(form.get("name")).trim(),
            email,
            password,
            callbackURL: verifiedURL,
          })
        : authClient.signIn.email({ email, password, callbackURL: verifiedURL }),
    );
    if (failure?.code === "EMAIL_NOT_VERIFIED" || (isSignUp && !failure)) {
      setPending(false);
      setUnverified(email);
    } else if (!failure) {
      hardNavigate(returnTo);
    }
  }

  const withProvider = (provider: "google" | "github") =>
    attempt(() =>
      authClient.signIn.social({
        provider,
        callbackURL: returnTo,
        errorCallbackURL: `${href(`/${mode}`)}${query}`,
      }),
    );

  if (unverified) {
    return (
      <VerifyEmail
        email={unverified}
        callbackURL={verifiedURL}
        onBack={() => setUnverified(null)}
      />
    );
  }

  const [beforePolicy, afterPolicy] = auth.policyNotice.split("{policy}");
  return (
    <div className="m-auto w-full max-w-sm space-y-6">
      <h1 className="pixel-heading text-center text-5xl">
        {isSignUp ? auth.signUpHeading : auth.signInHeading}
      </h1>
      {notice && (
        <p role="status" className="text-center text-pretty">
          {notice === "erased"
            ? auth.erasedNotice
            : fill(auth.deletedNotice, { days: formatNumber(locale, RESTORE_DAYS) })}
        </p>
      )}
      <PixelWindow title={isSignUp ? auth.signUpWindow : auth.signInWindow} className="space-y-5">
        <div className="grid gap-3">
          <Button variant="outline" disabled={pending} onClick={() => withProvider("google")}>
            <GoogleIcon /> {auth.google}
          </Button>
          <Button variant="outline" disabled={pending} onClick={() => withProvider("github")}>
            <Github aria-hidden /> {auth.github}
          </Button>
        </div>
        <p className="pixel-label flex items-center gap-3 text-muted-foreground before:h-0.5 before:flex-1 before:bg-border after:h-0.5 after:flex-1 after:bg-border">
          {auth.or}
        </p>
        <form onSubmit={submit} className="grid gap-4">
          {isSignUp && (
            <Field id="name" label={auth.name} autoComplete="name" maxLength={80} pattern=".*\S.*" />
          )}
          <Field id="email" label={auth.email} type="email" dir="ltr" autoComplete="email" />
          <Field
            id="password"
            label={isSignUp ? auth.newPassword : auth.password}
            type="password"
            dir="ltr"
            autoComplete={isSignUp ? "new-password" : "current-password"}
            minLength={isSignUp ? 8 : undefined}
            maxLength={128}
          />
          <p role="alert" className="text-sm text-destructive empty:hidden">
            {error}
          </p>
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? auth.pending : isSignUp ? auth.signUpButton : auth.signInButton}
          </Button>
        </form>
        {isSignUp && (
          <p className="text-center text-sm text-pretty text-muted-foreground">
            {beforePolicy}
            <Link href={href("/privacy")} className="underline underline-offset-4">
              {t.ui.common.privacy}
            </Link>
            {afterPolicy}
          </p>
        )}
      </PixelWindow>
      <p className="text-center text-sm text-muted-foreground">
        {isSignUp ? auth.toSignInQuestion : auth.toSignUpQuestion}{" "}
        <Link
          href={`${href(isSignUp ? "/sign-in" : "/sign-up")}${query}`}
          className="font-medium text-foreground underline underline-offset-4"
        >
          {isSignUp ? auth.toSignIn : auth.toSignUp}
        </Link>
      </p>
    </div>
  );
}

function Field({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<"input">) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} required className="rtl:text-right" {...props} />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}
