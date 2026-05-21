// src/hooks/useFetch.js
// A reusable hook that fetches data from any URL.
// Any component that needs data from an API just calls this hook.

import { useState, useEffect } from "react";

/**
 * useFetch fetches data from a given URL and tracks loading and error state.
 *
 * @param {string} url  The API endpoint to fetch from
 * @returns {{ data, loading, error }}
 */
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If no URL is provided, do nothing
    if (!url) return;

    // Reset state every time the URL changes
    setLoading(true);
    setError(null);
    setData(null);

    fetch(url)
      .then((res) => {
        // fetch() does NOT throw on 4xx/5xx — we check manually
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        setData(json);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [url]); // re-runs whenever the URL changes

  return { data, loading, error };
}