import Link from "next/link";
import { ArrowLeft, UtensilsCrossed } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <img
        src="/images/logo/logo-icon.png"
        alt="Waffle Diaries waffle icon"
        className="mb-6 h-28 w-28 object-contain"
      />
      <p className="font-hand text-3xl text-brand-orange">Page 404</p>
      <h1 className="mt-2 font-display text-4xl text-chocolate sm:text-5xl">
        Oops! This page took a wrong turn.
      </h1>
      <p className="mt-4 max-w-md text-base text-chocolate-soft sm:text-lg">
        Let&apos;s get you back to something delicious.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          Back Home
        </Link>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-white px-6 py-3 text-sm font-extrabold text-chocolate transition hover:bg-brand-cream"
        >
          <UtensilsCrossed className="h-4 w-4" />
          Explore Menu
        </Link>
      </div>
    </section>
  );
}
