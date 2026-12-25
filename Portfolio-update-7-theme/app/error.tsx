"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-50 px-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-semibold text-navy-900">Something went wrong</h1>
        <p className="mt-3 text-slate-600">An unexpected error occurred while loading this page. Please try again.</p>
        <button onClick={reset} className="btn-primary mt-8">
          Try again
        </button>
      </div>
    </main>
  );
}
