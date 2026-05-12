"use client";

import { useState } from "react";
import Link from "next/link";
import { TypographyH1, TypographyH2, TypographyP } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import { Link2 } from "lucide-react";

export default function ShortenPage() {
  const [url, setUrl] = useState("");
  const [shortened, setShortened] = useState("");

  const handleShorten = () => {
    if (!url.trim()) return;
    const encoded = encodeURIComponent(url.trim());
    setShortened(`${window.location.origin}/s/${btoa(encoded).slice(0, 8)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 shadow-xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <TypographyH1 className="text-4xl sm:text-5xl mb-4">
              URL Shortening
            </TypographyH1>
            <TypographyP className="text-lg text-slate-600 dark:text-slate-400">
              Enter any long URL and get a short link instantly. Start sharing faster with a clean, memorable address.
            </TypographyP>
          </div>
          <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            Back to home
          </Link>
        </div>

        <div className="space-y-6">
          <div className="grid gap-3">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Long URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://example.com/very/long/link"
              className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-400 dark:focus:ring-blue-900"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleShorten}>
              Shorten URL
            </Button>
            {shortened ? (
              <div className="rounded-2xl border border-green-300 bg-green-50 px-4 py-3 text-sm text-slate-900 dark:border-green-700 dark:bg-green-900/20 dark:text-green-100">
                <div className="font-medium text-green-800 dark:text-green-200">Short link ready</div>
                <a href={shortened} className="text-blue-600 hover:underline break-all dark:text-blue-300">
                  {shortened}
                </a>
              </div>
            ) : (
              <TypographyP className="text-slate-600 dark:text-slate-400">
                Paste a link and click the button to generate a short URL preview.
              </TypographyP>
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <TypographyH2 className="text-xl mb-2">Instant results</TypographyH2>
            <TypographyP className="text-slate-600 dark:text-slate-400">
              See a short link preview immediately. This demo page shows how the feature will behave when connected to the backend.
            </TypographyP>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <TypographyH2 className="text-xl mb-2">Share with confidence</TypographyH2>
            <TypographyP className="text-slate-600 dark:text-slate-400">
              Clean URLs are easier to share, remember, and use in campaigns — all from one simple page.
            </TypographyP>
          </div>
        </div>
      </div>
    </div>
  );
}
