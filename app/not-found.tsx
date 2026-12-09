import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center bg-concrete-50 px-4 py-20">
      <div className="max-w-lg text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-safety-500 text-charcoal-950 font-display text-xs font-bold uppercase tracking-widest mb-4">
          404 • Blueprint Not Found
        </span>
        <h1 className="font-display text-5xl font-extrabold uppercase text-charcoal-950">
          Page Under Construction or Moved
        </h1>
        <p className="mt-4 text-steel-600 text-base">
          The page you are looking for does not exist. Explore our completed
          projects or request a quote from our estimating team.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-charcoal-950 text-white font-display text-base font-bold uppercase tracking-wider hover:bg-charcoal-800 transition-colors"
          >
            <span>Return Home</span>
          </Link>
          <Link
            href="/contact#quote-form"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-safety-500 text-charcoal-950 font-display text-base font-bold uppercase tracking-wider hover:bg-safety-400 transition-colors"
          >
            <span>Get a Quote</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
