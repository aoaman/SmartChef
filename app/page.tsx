import Link from "next/link";
import { ArrowRight, ChefHat, ClipboardList, CookingPot } from "lucide-react";

export default function HomePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <section className="rounded-lg border border-steel-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-basil-100 text-basil-700">
          <ChefHat aria-hidden="true" />
        </div>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-normal text-steel-900 sm:text-5xl">
          Cook what actually fits your kitchen.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-steel-500 sm:text-lg">
          SmartChef recommends recipes that match both the ingredients you have
          and the equipment you can use, then ranks them by pantry fit.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/pantry"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-basil-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-basil-900"
          >
            Build pantry <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/recipes"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-steel-200 bg-white px-4 py-3 text-sm font-semibold text-steel-700 transition hover:border-basil-500 hover:text-basil-700"
          >
            View matches
          </Link>
        </div>
      </section>

      <section className="grid gap-4">
        <div className="rounded-lg border border-steel-200 bg-white p-5">
          <ClipboardList className="mb-3 text-tomato-500" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-steel-900">Pantry-aware</h2>
          <p className="mt-2 text-sm leading-6 text-steel-500">
            Add ingredients once and see which recipes are closest to ready.
          </p>
        </div>
        <div className="rounded-lg border border-steel-200 bg-white p-5">
          <CookingPot className="mb-3 text-basil-700" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-steel-900">Equipment-aware</h2>
          <p className="mt-2 text-sm leading-6 text-steel-500">
            Recipes requiring missing tools stay out of your results.
          </p>
        </div>
      </section>
    </div>
  );
}
