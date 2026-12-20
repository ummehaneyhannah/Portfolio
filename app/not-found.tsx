import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-50 px-6">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-bold text-navy-800">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-navy-900">This page could not be found</h1>
        <p className="mt-3 text-slate-600">The page you are looking for does not exist or may have moved.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to portfolio
        </Link>
      </div>
    </main>
  );
}
