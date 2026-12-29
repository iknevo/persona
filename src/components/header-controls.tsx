"use client";

import { useTheme } from "next-themes";
import { Logout, Moon, Sun, Volume2, VolumeX } from "pixelarticons/react";
import { useI18n } from "@/i18n/client";
import { authClient } from "@/lib/auth-client";
import { useLocal, writeLocal } from "@/lib/local-store";
import { hardNavigate } from "@/lib/navigation";
import { playSound, SOUND_KEY } from "@/lib/sound";
import { Button } from "./ui/button";

export function SoundToggle() {
  const { t } = useI18n();
  const on = useLocal(SOUND_KEY) === "on";
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={t.ui.header.sound}
      aria-pressed={on}
      onClick={() => {
        writeLocal(SOUND_KEY, on ? "off" : "on");
        playSound("select");
      }}
    >
      {on ? <Volume2 /> : <VolumeX />}
    </Button>
  );
}

export function ThemeToggle() {
  const { t } = useI18n();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={t.ui.header.theme}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  );
}

export function SignOutButton() {
  const { t, href } = useI18n();
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={t.ui.header.signOut}
      onClick={async () => {
        await authClient.signOut();
        hardNavigate(href("/"));
      }}
    >
      <Logout className="rtl:-scale-x-100" />
    </Button>
  );
}
