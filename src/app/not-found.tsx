import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Tamdrill",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="flex min-h-[60vh] items-center justify-center py-20"
    >
      <div className="container-site text-center">
        <p
          className="font-heading text-8xl font-black text-brand-600 opacity-30"
          aria-hidden="true"
        >
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl"
        >
          Page Not Found
        </h1>
        <p className="mt-4 text-steel-400 max-w-md mx-auto">
          The page you are looking for doesn&apos;t exist or has been moved.
          Try browsing our product catalog or returning to the homepage.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/" className="btn-primary">
            Return to Homepage
          </Link>
          <Link href="/products" className="btn-secondary">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
