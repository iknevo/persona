import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="m-auto space-y-6 text-center">
      <h1 className="pixel-heading text-7xl">Game over</h1>
      <p className="text-lg text-muted-foreground">There&apos;s nothing at this address.</p>
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Back to start
      </Link>
    </div>
  );
}
