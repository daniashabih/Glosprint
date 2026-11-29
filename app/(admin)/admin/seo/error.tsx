"use client";

import ErrorState from "@/components/admin/dashboard/ErrorState";

export default function SeoDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="The SEO dashboard could not be loaded"
      message={error.message}
      digest={error.digest}
      reset={reset}
    />
  );
}
