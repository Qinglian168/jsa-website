"use client";

import { useEffect } from "react";

/**
 * Static-hosting friendly redirect stub (GitHub Pages has no server-side 301).
 * Uses meta refresh (hoisted to <head> by React 19) + JS replace + visible link.
 * Pair with `alternates.canonical` metadata pointing to the destination so
 * search engines consolidate signals to the canonical URL.
 */
export function RedirectStub({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-lg font-semibold text-[#1a1a2e]">This page has moved.</p>
        <p className="text-sm text-[#5a6270]">
          You are being redirected to{" "}
          <a href={to} className="text-[#0066cc] font-semibold hover:underline">
            {to}
          </a>
        </p>
      </div>
    </>
  );
}
