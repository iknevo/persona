import { notFound } from "next/navigation";

/** Any address that matches no page, so the "not found" page appears in the right language. */
export default function UnknownPage() {
  notFound();
}
