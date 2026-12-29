"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { fill, formatDate } from "@/i18n/format";
import { DAY_MS, RESTORE_DAYS } from "@/lib/account";
import { postAction } from "@/lib/api-client";
import { hardNavigate } from "@/lib/navigation";
import { useTimeZone } from "./local-date";
import { DeleteAccountDialog } from "./delete-account-dialog";
import { PixelWindow } from "./pixel/window";
import { Button } from "./ui/button";

export function RestoreAccount({ userId, deletedAt }: { userId: string; deletedAt: Date }) {
  const { locale, t, href } = useI18n();
  const timeZone = useTimeZone();
  const text = t.ui.restore;
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirmingErase, setConfirmingErase] = useState(false);
  const erasedAt = deletedAt.getTime() + RESTORE_DAYS * DAY_MS;

  async function restore() {
    setPending(true);
    setFailed(false);
    if (await postAction("/api/account/restore")) {
      hardNavigate(href("/dashboard"));
    } else {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <div className="m-auto w-full max-w-md space-y-6 text-center">
      <h1 className="pixel-heading text-6xl">{text.heading}</h1>
      <PixelWindow title={text.window} className="space-y-5">
        <p className="text-lg text-pretty">
          {fill(text.body, {
            date: formatDate(locale, deletedAt, timeZone),
            erased: formatDate(locale, erasedAt, timeZone),
          })}
        </p>
        <p role="alert" className="text-destructive empty:hidden">
          {failed && text.error}
        </p>
        <div className="grid justify-center gap-3">
          <Button size="lg" disabled={pending} onClick={restore}>
            {pending ? text.pending : text.action}
          </Button>
          <Button variant="ghost" disabled={pending} onClick={() => setConfirmingErase(true)}>
            {t.ui.account.erase}
          </Button>
        </div>
      </PixelWindow>
      <DeleteAccountDialog
        userId={userId}
        alreadyDeleted
        open={confirmingErase}
        onOpenChange={setConfirmingErase}
      />
    </div>
  );
}
