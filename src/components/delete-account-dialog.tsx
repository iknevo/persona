"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { fill, formatNumber } from "@/i18n/format";
import { RESTORE_DAYS } from "@/lib/account";
import { postAction } from "@/lib/api-client";
import { hardNavigate } from "@/lib/navigation";
import { clearDraft } from "@/lib/test/draft";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Checkbox } from "./ui/checkbox";

/**
 * Deletes the account so it can still be restored for a while, or erases it for good. An account
 * that is `alreadyDeleted` can only be erased.
 */
export function DeleteAccountDialog({
  userId,
  alreadyDeleted = false,
  open,
  onOpenChange,
}: {
  userId: string;
  alreadyDeleted?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale, t, href } = useI18n();
  const text = t.ui.account;
  const [eraseNow, setEraseNow] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const erase = alreadyDeleted || eraseNow;

  async function submit() {
    setPending(true);
    setFailed(false);
    if (await postAction(erase ? "/api/account/erase" : "/api/account/delete")) {
      if (erase) clearDraft(userId);
      hardNavigate(`${href("/sign-in")}?${erase ? "erased" : "deleted"}`);
    } else {
      setFailed(true);
      setPending(false);
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setFailed(false);
        setEraseNow(false);
        onOpenChange(next);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{alreadyDeleted ? text.eraseTitle : text.dialogTitle}</AlertDialogTitle>
          <AlertDialogDescription>
            {erase
              ? text.eraseBody
              : fill(text.dialogBody, { days: formatNumber(locale, RESTORE_DAYS) })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {!alreadyDeleted && (
          <label className="flex cursor-pointer items-center gap-3">
            <Checkbox checked={eraseNow} onCheckedChange={setEraseNow} disabled={pending} />
            {text.eraseNow}
          </label>
        )}
        <p role="alert" className="text-destructive empty:hidden">
          {failed && text.error}
        </p>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{text.cancel}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" disabled={pending} onClick={submit}>
            {pending ? text.deleting : erase ? text.erase : text.delete}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
