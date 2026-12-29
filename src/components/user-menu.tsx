"use client";

import Link from "next/link";
import { ChartLine, Logout, Play, Trash, Undo, User } from "pixelarticons/react";
import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";
import { hardNavigate } from "@/lib/navigation";
import { DeleteAccountDialog } from "./delete-account-dialog";
import { Sprite } from "./pixel/sprite";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type Props = {
  userId: string;
  name: string;
  email: string;
  /** A deleted account can only be restored or signed out of. */
  deleted: boolean;
  latest: { id: string; type: string } | null;
};

/** The avatar is the player's latest character, or their initial before the first test. */
export function UserMenu({ userId, name, email, deleted, latest }: Props) {
  const { t, href } = useI18n();
  const { header, restore, account } = t.ui;
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  async function signOut() {
    await authClient.signOut();
    hardNavigate(href("/"));
  }

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          render={<Button variant="outline" size="icon" aria-label={header.menu} />}
        >
          {latest ? (
            <Sprite type={latest.type} className="size-8" />
          ) : (
            <span aria-hidden className="text-2xl">
              {[...name.trim()][0] ?? <User />}
            </span>
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={8} className="w-64">
          <div className="border-b-2 border-pixel-shadow bg-title-bar px-3 py-2">
            <p className="truncate font-medium">
              <bdi>{name}</bdi>
            </p>
            <p className="truncate text-sm">
              <bdi>{email}</bdi>
            </p>
          </div>
          {deleted ? (
            <DropdownMenuItem render={<Link href={href("/restore")} />}>
              <Undo aria-hidden /> {restore.title}
            </DropdownMenuItem>
          ) : (
            <>
              <DropdownMenuItem render={<Link href={href("/dashboard")} />}>
                <ChartLine aria-hidden /> {header.results}
              </DropdownMenuItem>
              {latest && (
                <DropdownMenuItem render={<Link href={href(`/results/${latest.id}`)} />}>
                  <User aria-hidden /> {header.character}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem render={<Link href={href("/test")} />}>
                <Play aria-hidden className="rtl:-scale-x-100" /> {header.test}
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut}>
            <Logout aria-hidden className="rtl:-scale-x-100" /> {header.signOut}
          </DropdownMenuItem>
          {!deleted && (
            <DropdownMenuItem variant="destructive" onClick={() => setConfirmingDelete(true)}>
              <Trash aria-hidden /> {account.delete}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <DeleteAccountDialog userId={userId} open={confirmingDelete} onOpenChange={setConfirmingDelete} />
    </>
  );
}
