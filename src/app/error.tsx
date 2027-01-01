"use client";

import { Broken } from "@/look/NotFound";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <Broken again={reset} />;
}
