"use client";

import { ArrowLeft, ArrowRight } from "pixelarticons/react";
import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { useLocal, writeLocal } from "@/lib/local-store";
import { hardNavigate } from "@/lib/navigation";
import { playSound } from "@/lib/sound";
import { characters } from "@/lib/test/characters";
import { questions, TEST_VERSION } from "@/lib/test/questions";
import type { Answers, Choice } from "@/lib/test/scoring";
import { Sprite } from "./pixel/sprite";
import { PixelWindow } from "./pixel/window";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";

const total = questions.length;

/** Reads saved answers, dropping anything that is not a valid answer to a current question. */
function parseDraft(raw: string | null | undefined): Answers {
  try {
    const saved = JSON.parse(raw ?? "{}") ?? {};
    return Object.fromEntries(
      questions.flatMap(({ id }) => (saved[id] === "a" || saved[id] === "b" ? [[id, saved[id]]] : [])),
    );
  } catch {
    return {};
  }
}

export function TestRunner({ userId }: { userId: string }) {
  const draftKey = `fourfold:draft:${TEST_VERSION}:${userId}`;
  const raw = useLocal(draftKey);
  const answers = useMemo(() => parseDraft(raw), [raw]);
  // Null until the player moves, which means "the first unanswered question".
  const [position, setPosition] = useState<number | null>(null);
  const [status, setStatus] = useState<"playing" | "saving" | "cleared">("playing");
  const [error, setError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const answered = Object.keys(answers).length;
  const firstUnanswered = questions.findIndex((q) => !answers[q.id]);
  const index = position ?? (firstUnanswered === -1 ? total : firstUnanswered);
  const question = questions[index];

  function choose(choice: Choice) {
    if (!question) return;
    playSound("select");
    // Pin the position first: saving the answer changes which question is "first unanswered".
    setPosition(index + 1);
    writeLocal(draftKey, JSON.stringify({ ...answers, [question.id]: choice }));
  }

  function goBack() {
    if (index === 0 || status !== "playing") return;
    playSound("back");
    setPosition(index - 1);
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || status !== "playing") return;
    const key = event.key.toLowerCase();
    if (key === "a" || key === "1") choose("a");
    else if (key === "b" || key === "2") choose("b");
    else if (key === "arrowleft") goBack();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  // Move focus to the new question so screen readers announce it.
  useEffect(() => {
    if (position !== null) headingRef.current?.focus();
  }, [position]);

  async function finish() {
    setStatus("saving");
    setError("");
    try {
      const response = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (response.status === 401) return hardNavigate("/sign-in?next=/test");
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);

      setStatus("cleared");
      writeLocal(draftKey, null);
      playSound("clear");
      setTimeout(() => hardNavigate(`/results/${body.id}`), 1400);
    } catch {
      setError("Your result wasn't saved. Your answers are still here, so please try again.");
      setStatus("playing");
    }
  }

  // The draft lives in this browser, so there is nothing to show until it has been read.
  if (raw === undefined) return <p className="pixel-label m-auto text-xl">Loading...</p>;

  if (status === "cleared") {
    return (
      <div role="status" className="m-auto space-y-6 text-center">
        <div aria-hidden className="flex flex-wrap justify-center gap-2">
          {["ENTP", "INFJ", "ESTP", "ISTJ"].map((type) => (
            <Sprite key={type} type={type} className="size-16 animate-hop" />
          ))}
        </div>
        <p className="pixel-heading text-7xl">Stage clear!</p>
        <p className="text-lg text-muted-foreground">Revealing your character...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto my-auto w-full max-w-2xl space-y-8">
      <div className="space-y-2">
        <div className="pixel-label flex justify-between text-lg">
          <span>{question ? `Question ${index + 1} of ${total}` : "All answered"}</span>
          <span>{Math.round((answered / total) * 100)}%</span>
        </div>
        <Progress value={answered} max={total} aria-label="Questions answered" />
      </div>

      {question ? (
        <div key={question.id} className="animate-pop space-y-6">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="min-h-20 text-2xl font-semibold text-balance outline-none sm:text-3xl"
          >
            {question.prompt}
          </h1>
          <div className="grid gap-4">
            {(["a", "b"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={answers[question.id] === choice}
                onClick={() => choose(choice)}
                className="group pixel-press flex min-h-20 items-center gap-4 border-2 border-pixel-shadow bg-card p-4 text-left text-lg text-card-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              >
                <span
                  aria-hidden
                  className="pixel-heading grid size-10 shrink-0 place-items-center border-2 border-pixel-shadow bg-primary text-2xl text-primary-foreground"
                >
                  {choice.toUpperCase()}
                </span>
                {question[choice].text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <PixelWindow title="ready.exe" className="space-y-4 text-center">
          <h1 ref={headingRef} tabIndex={-1} className="pixel-heading text-4xl outline-none">
            That&apos;s all {total}
          </h1>
          <p className="text-muted-foreground">
            One of {Object.keys(characters).length} characters is waiting. You can still go back and
            change an answer.
          </p>
          <p role="alert" className="text-destructive empty:hidden">
            {error}
          </p>
          <Button size="lg" onClick={finish} disabled={status === "saving"}>
            {status === "saving" ? "Saving..." : "See my character"}
          </Button>
        </PixelWindow>
      )}

      <div className="flex items-center justify-between gap-4">
        <Button variant="outline" onClick={goBack} disabled={index === 0 || status !== "playing"}>
          <ArrowLeft aria-hidden /> Back
        </Button>
        {question && (
          <p className="text-sm text-muted-foreground max-sm:hidden">
            Press A or B to answer, left arrow to go back
          </p>
        )}
        {question && answers[question.id] && (
          <Button variant="outline" onClick={() => setPosition(index + 1)}>
            Next <ArrowRight aria-hidden />
          </Button>
        )}
      </div>
    </div>
  );
}
