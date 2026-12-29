"use client";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { error } = useI18n().t.ui;
  return (
    <div className="m-auto space-y-6 text-center">
      <h1 className="pixel-heading text-6xl">{error.heading}</h1>
      <p className="text-lg text-muted-foreground">{error.body}</p>
      <Button size="lg" onClick={reset}>
        {error.action}
      </Button>
    </div>
  );
}
