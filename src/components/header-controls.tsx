"use client";

import { useTheme } from "next-themes";
import { Logout, Moon, Sun, Volume2, VolumeX } from "pixelarticons/react";
import { authClient } from "@/lib/auth-client";
import { useLocal, writeLocal } from "@/lib/local-store";
import { hardNavigate } from "@/lib/navigation";
import { playSound, SOUND_KEY } from "@/lib/sound";
import { Button } from "./ui/button";

export function SoundToggle() {
  const on = useLocal(SOUND_KEY) === "on";
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Sound effects"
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
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Switch between light and dark"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="hidden dark:block" />
      <Moon className="dark:hidden" />
    </Button>
  );
}

export function SignOutButton() {
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Sign out"
      onClick={async () => {
        await authClient.signOut();
        hardNavigate("/");
      }}
    >
      <Logout />
    </Button>
  );
}
