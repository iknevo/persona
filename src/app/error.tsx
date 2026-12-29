"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="m-auto space-y-6 text-center">
      <h1 className="pixel-heading text-6xl">Something broke</h1>
      <p className="text-lg text-muted-foreground">This page didn&apos;t load. Your saved results are safe.</p>
      <Button size="lg" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
