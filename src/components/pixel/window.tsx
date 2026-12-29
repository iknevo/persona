import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A panel with a retro title bar. */
export function PixelWindow({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className="pixel-shadow border-2 border-pixel-shadow bg-card text-card-foreground">
      <header className="flex items-center gap-2 border-b-2 border-pixel-shadow bg-title-bar px-3 py-1.5">
        <span aria-hidden className="flex gap-0.5">
          <i className="size-2.5 border border-black bg-(--sw-2)" />
          <i className="size-2.5 border border-black bg-(--sw-4)" />
          <i className="size-2.5 border border-black bg-(--sw-6)" />
        </span>
        <h2 className="font-pixel text-lg leading-none tracking-wide rtl:text-xl rtl:leading-none rtl:font-bold rtl:tracking-normal">{title}</h2>
      </header>
      <div className={cn("p-4 sm:p-6", className)}>{children}</div>
    </section>
  );
}
