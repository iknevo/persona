"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { postAction } from "@/lib/api-client";
import { hardNavigate } from "@/lib/navigation";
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

export function DeleteAccountDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t, href } = useI18n();
  const text = t.ui.account;
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function deleteAccount() {
    setPending(true);
    setFailed(false);
    if (await postAction("/api/account/delete")) {
      hardNavigate(`${href("/sign-in")}?deleted`);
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
        onOpenChange(next);
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{text.dialogTitle}</AlertDialogTitle>
          <AlertDialogDescription>{text.dialogBody}</AlertDialogDescription>
        </AlertDialogHeader>
        <p role="alert" className="text-destructive empty:hidden">
          {failed && text.error}
        </p>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{text.cancel}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" disabled={pending} onClick={deleteAccount}>
            {pending ? text.deleting : text.delete}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
