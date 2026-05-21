// src/pages/About.jsx
// The About page — uses useFetch to load a random quote from a public API.
// Demonstrates all three states: loading, error, and success.

import { useFetch } from "../hooks/useFetch";

// Free public API — no auth needed, returns a random quote
const QUOTE_API = "https://dummyjson.com/quotes/random";

export function About() {
  const { data: quote, loading, error } = useFetch(QUOTE_API);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-stone-900 mb-4">About Shopwise</h1>
        <p className="text-stone-500 text-lg leading-relaxed">
          Shopwise is a curated marketplace for people who believe the things
          you surround yourself with should be considered, not impulsive. We
          source minimal, well-made goods from independent makers across Africa
          and beyond.
        </p>
      </div>

      {/* Values section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
        {[
          { title: "Quality over quantity", desc: "Every product is vetted before it's listed." },
          { title: "Local first", desc: "We prioritise makers within the continent." },
          { title: "No fast fashion", desc: "We don't stock anything designed to be thrown away." },
        ].map((item) => (
          <div key={item.title} className="bg-white border border-stone-100 rounded-2xl p-5">
            <h3 className="font-semibold text-stone-900 mb-2">{item.title}</h3>
            <p className="text-sm text-stone-400">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Quote section — fetched from API */}
      <div className="bg-stone-50 rounded-2xl p-8">
        <p className="text-xs font-medium text-stone-400 uppercase tracking-widest mb-4">
          Today's inspiration
        </p>

        {/* Loading state */}
        {loading && (
          <p className="text-stone-400 text-sm animate-pulse" data-testid="quote-loading">
            Fetching today's quote…
          </p>
        )}

        {/* Error state */}
        {error && (
          <p className="text-red-400 text-sm" data-testid="quote-error">
            Could not load quote. {error}
          </p>
        )}

        {/* Success state */}
        {quote && (
          <div data-testid="quote-content">
            <blockquote className="text-xl text-stone-700 font-medium leading-relaxed mb-4">
              "{quote.quote}"
            </blockquote>
            <p className="text-sm text-stone-400">— {quote.author}</p>
          </div>
        )}
      </div>

      {/* Shopping tips section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-stone-900 mb-6">Smart shopping tips</h2>
        <ul className="space-y-4">
          {[
            "Buy less, choose well — one quality item beats five disposable ones.",
            "Check the material before you check the price.",
            "Support makers whose values align with yours.",
            "Wait 48 hours before any purchase over $50.",
            "A product with a story lasts longer in your heart and your home.",
          ].map((tip, i) => (
            <li key={i} className="flex gap-3 text-stone-600 text-sm">
              <span className="text-stone-300 font-mono">{String(i + 1).padStart(2, "0")}</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}