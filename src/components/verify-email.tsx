"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";
import { PixelWindow } from "./pixel/window";
import { Button } from "./ui/button";

/** Shown after signing up, or signing in with an address that is not confirmed yet. */
export function VerifyEmail({
  email,
  callbackURL,
  onBack,
}: {
  email: string;
  callbackURL: string;
  onBack: () => void;
}) {
  const { auth } = useI18n().t.ui;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "limited" | "failed">("idle");

  async function resend() {
    setStatus("sending");
    const { error } = await authClient
      .sendVerificationEmail({ email, callbackURL })
      .catch(() => ({ error: { status: 0 } }));
    setStatus(!error ? "sent" : error.status === 429 ? "limited" : "failed");
  }

  const [before, after] = auth.verifyBody.split("{email}");
  return (
    <div className="m-auto w-full max-w-sm space-y-6 text-center">
      <h1 className="pixel-heading text-5xl">{auth.verifyHeading}</h1>
      <PixelWindow title={auth.verifyWindow} className="space-y-5">
        <p className="text-pretty">
          {before}
          <bdi className="font-medium wrap-anywhere">{email}</bdi>
          {after}
        </p>
        <p className="text-sm text-pretty text-muted-foreground">{auth.verifySpam}</p>
        <p role="status" className="text-sm empty:hidden">
          {status === "sent" && auth.verifyResent}
        </p>
        <p role="alert" className="text-sm text-destructive empty:hidden">
          {status === "limited" ? auth.errorRate : status === "failed" ? auth.errorGeneric : null}
        </p>
        <div className="grid gap-3">
          <Button variant="outline" disabled={status === "sending"} onClick={resend}>
            {status === "sending" ? auth.pending : auth.verifyResend}
          </Button>
          <Button variant="ghost" onClick={onBack}>
            {auth.verifyBack}
          </Button>
        </div>
      </PixelWindow>
    </div>
  );
}
